# Knowledge Network site

Turns the Obsidian vault (sources/ + entities/) into a static graph site deployed to GitHub Pages.

## Build locally

```bash
cd .site
npm install
cd ..
node .site/build.mjs
open _site/index.html
```

## Deploy

Push to `main`. `.github/workflows/deploy.yml` runs the build and publishes `_site/` to Pages.

One-time GitHub setup: **Settings → Pages → Source: "GitHub Actions"**.

## How it works

`build.mjs` walks:

- `sources/*.md` → `source:<filename>` nodes
- `entities/{theories,constructs,methods,datasets,metrics}/*.md` → `<type>:<name>` nodes

Edges come from each source's frontmatter arrays (`theories`, `constructs`, `methods`, `datasets`, `metrics`). Entity names resolve via filename or `aliases`; unresolved names get stub nodes so the graph stays whole.

Markdown is preprocessed at build time:

- `![[image.png]]` / `[[image.png]]` → `<img src="assets/...">`
- `[[Entity Name]]` / `[[source_id]]` → in-graph navigation link
- `==highlight==` → `<mark>`

`vault/assets/` is copied to `_site/assets/`. Everything else renders client-side via `marked`.

## Files

- `build.mjs` — generator
- `template.html` — design (D3 + marked)
- `package.json` — just `js-yaml`
