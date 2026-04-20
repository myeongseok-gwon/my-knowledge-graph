#!/usr/bin/env node
// Build the Knowledge Network site from the Obsidian vault.
// Walks sources/ and entities/, builds a graph, inlines everything into index.html.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const VAULT = path.resolve(__dirname, '..');
const OUT = process.env.OUT_DIR ? path.resolve(process.env.OUT_DIR) : path.join(VAULT, '_site');
const TEMPLATE = path.join(__dirname, 'template.html');

const ENTITY_DIRS = {
  theory: 'entities/theories',
  construct: 'entities/constructs',
  method: 'entities/methods',
  dataset: 'entities/datasets',
  metric: 'entities/metrics',
};

const IMG_EXT = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg']);

function readFrontmatter(raw) {
  if (!raw.startsWith('---')) return { data: {}, body: raw };
  const end = raw.indexOf('\n---', 3);
  if (end === -1) return { data: {}, body: raw };
  const fmText = raw.slice(3, end).trim();
  const body = raw.slice(end + 4).replace(/^\r?\n/, '');
  let data = {};
  try { data = yaml.load(fmText) || {}; }
  catch (e) { console.warn('yaml parse failed:', e.message); }
  return { data, body };
}

function walkMd(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const stat = fs.statSync(p);
    if (stat.isDirectory()) out.push(...walkMd(p));
    else if (name.endsWith('.md')) out.push(p);
  }
  return out;
}

function firstAuthorLastName(authors = []) {
  const a = authors[0];
  if (!a) return '';
  const parts = String(a).trim().split(/\s+/);
  return parts[parts.length - 1];
}

function sourceLabel(fm, fallback) {
  const last = firstAuthorLastName(fm.authors);
  if (last && fm.year) {
    const multi = (fm.authors || []).length > 1 ? ' et al.' : '';
    return `${last}${multi} ${fm.year}`;
  }
  return fm.title || fallback;
}

function trunc(s, n) {
  if (!s) return '';
  return s.length > n ? s.slice(0, n - 1) + '…' : s;
}

// ── Collect nodes ───────────────────────────────────────────────────────────

const nodesById = new Map();
const edges = [];

function upsertNode(id, props) {
  if (nodesById.has(id)) {
    Object.assign(nodesById.get(id), props);
    return nodesById.get(id);
  }
  const node = { id, ...props };
  nodesById.set(id, node);
  return node;
}

function entityId(type, name) { return `${type}:${name}`; }

// Load entities first so name/alias lookups are available for source processing.
const entityByKey = new Map(); // lowercased name/alias -> {type, id, name}
for (const [type, rel] of Object.entries(ENTITY_DIRS)) {
  const dir = path.join(VAULT, rel);
  for (const file of walkMd(dir)) {
    const raw = fs.readFileSync(file, 'utf8');
    const { data: fm, body } = readFrontmatter(raw);
    const name = path.basename(file, '.md');
    const id = entityId(type, name);
    const aliases = Array.isArray(fm.aliases) ? fm.aliases : [];
    const meta = [];
    meta.push(type.charAt(0).toUpperCase() + type.slice(1));
    if (fm.origin_year) meta.push(String(fm.origin_year));
    if (fm.provider) meta.push(String(fm.provider));
    if (fm.access) meta.push(String(fm.access));
    if (aliases.length) meta.push(aliases.slice(0, 2).join('/'));

    upsertNode(id, {
      type,
      label: name,
      meta: meta.slice(0, 4),
      aliases,
      content: body,
      filepath: rel + '/' + path.basename(file),
    });

    entityByKey.set(name.toLowerCase(), { type, id, name });
    for (const a of aliases) entityByKey.set(String(a).toLowerCase(), { type, id, name });
  }
}

// Load sources and build type→name→entityId edges via frontmatter.
const sourceByKey = new Map(); // filename-stem (lowercased) -> id
const sourceFiles = walkMd(path.join(VAULT, 'sources'));
for (const file of sourceFiles) {
  const raw = fs.readFileSync(file, 'utf8');
  const { data: fm, body } = readFrontmatter(raw);
  const stem = path.basename(file, '.md');
  const id = `source:${stem}`;
  const meta = [];
  if (fm.year) meta.push(String(fm.year));
  if (fm.source_type) meta.push(String(fm.source_type));
  if (fm.journal) meta.push(trunc(String(fm.journal), 22));
  else if (fm.show) meta.push(trunc(String(fm.show), 22));

  upsertNode(id, {
    type: 'source',
    label: sourceLabel(fm, stem),
    title: fm.title || stem,
    meta: meta.slice(0, 3),
    content: body,
    filepath: 'sources/' + path.basename(file),
  });
  sourceByKey.set(stem.toLowerCase(), id);

  // Frontmatter → entity edges.
  const fmMap = {
    theory: fm.theories,
    construct: fm.constructs,
    method: fm.methods,
    dataset: fm.datasets,
    metric: fm.metrics,
  };
  for (const [type, list] of Object.entries(fmMap)) {
    if (!Array.isArray(list)) continue;
    for (const rawName of list) {
      if (!rawName) continue;
      const key = String(rawName).trim();
      const hit = entityByKey.get(key.toLowerCase());
      let targetId;
      if (hit && hit.type === type) {
        targetId = hit.id;
      } else {
        // Create a ghost entity node so the graph never loses edges.
        targetId = entityId(type, key);
        if (!nodesById.has(targetId)) {
          upsertNode(targetId, {
            type,
            label: key,
            meta: [type.charAt(0).toUpperCase() + type.slice(1), 'stub'],
            aliases: [],
            content: `## ${key}\n\n*No entity page exists for this ${type} yet.*`,
            filepath: null,
          });
          entityByKey.set(key.toLowerCase(), { type, id: targetId, name: key });
        }
      }
      edges.push({ source: id, target: targetId });
    }
  }
}

// ── Preprocess markdown content: images, wikilinks, highlights ──────────────
// Also collects wikilink edges from every body (sources and entities both).

function preprocess(md, fromId) {
  if (!md) return '';
  let s = md;
  // Embedded image wikilinks: ![[file.png]] or [[file.png]]
  s = s.replace(/!?\[\[([^\]]+?)\]\]/g, (match, inner) => {
    const parts = inner.split('|');
    const rawTarget = parts[0].trim();
    const display = (parts[1] || rawTarget).trim();
    // Strip any "#heading" or "^block" fragment for resolution purposes.
    const target = rawTarget.split(/[#^]/)[0].trim();
    const ext = path.extname(target).toLowerCase();
    if (IMG_EXT.has(ext)) {
      const file = path.basename(target);
      return `<img class="md-img" src="assets/${encodeURIComponent(file)}" alt="${display}" />`;
    }
    const asSourceId = sourceByKey.get(target.toLowerCase());
    if (asSourceId) {
      if (fromId && fromId !== asSourceId) edges.push({ source: fromId, target: asSourceId });
      return `<a class="wikilink" data-node="${asSourceId}" href="#${asSourceId}">${display}</a>`;
    }
    const asEntity = entityByKey.get(target.toLowerCase());
    if (asEntity) {
      if (fromId && fromId !== asEntity.id) edges.push({ source: fromId, target: asEntity.id });
      return `<a class="wikilink" data-node="${asEntity.id}" href="#${asEntity.id}">${display}</a>`;
    }
    return `<span class="wikilink wikilink-dead">${display}</span>`;
  });
  // Obsidian highlight syntax ==text==
  s = s.replace(/==([^=\n]+)==/g, '<mark>$1</mark>');
  return s;
}

for (const node of nodesById.values()) {
  node.content = preprocess(node.content || '', node.id);
}

// Deduplicate edges (A-B vs B-A).
const seen = new Set();
const finalEdges = [];
for (const e of edges) {
  const k = [e.source, e.target].sort().join('|');
  if (seen.has(k) || e.source === e.target) continue;
  seen.add(k);
  // Drop edges that reference missing nodes, just in case.
  if (!nodesById.has(e.source) || !nodesById.has(e.target)) continue;
  finalEdges.push(e);
}

const graph = {
  generatedAt: new Date().toISOString(),
  nodes: Array.from(nodesById.values()),
  links: finalEdges,
};

// ── Write output ────────────────────────────────────────────────────────────

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

// Symlink assets/ (avoids duplicating images on disk; upload-pages-artifact
// dereferences symlinks, so deploys still ship the actual files).
const assetsSrc = path.join(VAULT, 'assets');
const assetsDst = path.join(OUT, 'assets');
if (fs.existsSync(assetsSrc)) {
  fs.symlinkSync(path.relative(OUT, assetsSrc), assetsDst, 'dir');
}

const template = fs.readFileSync(TEMPLATE, 'utf8');
const html = template.replace(
  '/*__GRAPH_DATA__*/null',
  JSON.stringify(graph)
);
fs.writeFileSync(path.join(OUT, 'index.html'), html);

// Emit a sitemap-ish redirect at root in case the user wants raw JSON.
fs.writeFileSync(path.join(OUT, 'graph.json'), JSON.stringify(graph, null, 2));

const summary = {
  sources: graph.nodes.filter(n => n.type === 'source').length,
  theories: graph.nodes.filter(n => n.type === 'theory').length,
  constructs: graph.nodes.filter(n => n.type === 'construct').length,
  methods: graph.nodes.filter(n => n.type === 'method').length,
  datasets: graph.nodes.filter(n => n.type === 'dataset').length,
  metrics: graph.nodes.filter(n => n.type === 'metric').length,
  links: graph.links.length,
};
console.log('Built site →', OUT);
console.log(summary);
