---
type: entity
entity_type: theory
read: false
aliases:
  - "System 1 / System 2"
  - "Dual-Process Theory"
key_authors:
  - "Daniel Kahneman"
  - "Keith Stanovich"
origin_year: 2000
---

# Dual Process Theory

## Description

A cognitive-psychology framework proposing that human reasoning is produced by two interacting systems: **System 1** (fast, automatic, intuitive, low effort) and **System 2** (slow, deliberate, analytical, effortful). Popularized by Daniel Kahneman's *Thinking, Fast and Slow* (2011). Applied in IS and AI research as a lens for understanding when intuitive judgments suffice and when deliberate review is required — and increasingly as a design metaphor for AI systems that pair rapid draft generation with a deliberate verification pass.

## Core Constructs

- **System 1 processing** — fast, intuitive, associative, parallel
- **System 2 processing** — slow, analytical, rule-based, serial, effortful
- **Cognitive bias** — systematic errors that arise when System 1 overreaches without System 2 oversight

## Papers in This Wiki

- [[li_etal2026_discharge_summary]] — motivational framework | Authors cite Kahneman's System 1/System 2 distinction to justify treating LLM draft generation as "System 1" output and designing an iterative self-evaluation loop as the "System 2" deliberate-review analogue.

## Related Theories

- [[Cognitive Load Theory]] — complements; cognitive load affects the availability of effortful System 2 reasoning
- [[Elaboration Likelihood Model]] — parallel structure; central vs. peripheral processing maps loosely onto System 2 vs. System 1

## IS Tradition

Dual process theory is most commonly imported into IS research on technology acceptance, trust in AI, and human-AI decision-making, where the question of whether users engage System 1 (heuristic trust) or System 2 (analytical evaluation) with AI outputs shapes adoption and safety. Increasingly, the theory is also used *prescriptively* as a design metaphor: AI pipelines that pair a fast generation step with a deliberate verification or critique step (self-evaluation, self-reflection, chain-of-thought + critic) are explicitly framed as System-2 augmentations of a System-1 base model.

## Notes

Li et al. (2026) use the theory in a notably design-oriented way: rather than studying how users process AI outputs, they argue that the *model itself* should be given a System 2 stage. The iterative self-evaluation loop — segmenting inputs, re-feeding the draft alongside each segment, and checking for omissions — is explicitly positioned as the System 2 counterpart to an LLM's default System 1 generation. This reframes "self-refinement" and "self-reflection" techniques under a familiar cognitive-science banner and suggests a rich design space where fine-tuning builds System 1 fluency while inference-time loops build System 2 reliability.
