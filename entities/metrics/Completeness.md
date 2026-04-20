---
type: entity
entity_type: metric
read: false
aliases:
  - "Summary Completeness"
metric_type: "human-rated qualitative (Likert)"
range: "[1, 5]"
direction: "higher-is-better"
---

# Completeness

## Definition

The extent to which a generated text includes all relevant information from the source, without omission of clinically or operationally important content. Typically elicited as a **1–5 Likert rating** from trained human evaluators who compare the generation against source data and/or a human-written reference.

## Interpretation

- **Higher is better**, 1 (severely incomplete) to 5 (fully covers all relevant source content).
- Particularly important in medical, legal, and compliance contexts where omission of a specific fact (a medication, a lab value, a procedure) changes downstream decisions.
- **Captures**: recall-like coverage from a human expert's perspective; information the generation should have included but did not.
- **Misses**: correctness of what *is* included, clarity, stylistic quality, actionability.
- **Reliability**: Multi-rater designs should report inter-rater agreement (Fleiss' or Cohen's κ). Values of κ ≥ 0.6 are considered substantial agreement.

## Papers in This Wiki

- [[li_etal2026_discharge_summary]] — primary human-rated outcome targeted by the self-evaluation mechanism | Six evaluators (3 licensed physicians + 3 medical researchers), 1–5 Likert, Fleiss' κ = 0.83. Human-written references scored 4.9 ± 0.13; best AI configuration (Qwen2-7B + DoRA + Self-Evaluation) scored 4.9 ± 0.12, approaching parity. Completeness jumps from 4.2 (initial draft) to 4.6 after one self-evaluation iteration, motivating the loop as an omission-reduction mechanism.

## Related Metrics

- [[Accuracy]] — distinct but complementary; a summary can be accurate yet incomplete, or complete yet inaccurate.
- [[Utility]] — downstream consequence; completeness feeds into utility but does not guarantee it.
- [[ROUGE]] — automatic recall proxy; correlates with completeness but misses semantic paraphrase.

## Notes

Completeness is the human-rated dimension most directly aligned with the iterative self-evaluation mechanism in Li et al. (2026): segmenting inputs and re-checking each against the draft is explicitly a completeness-recovery procedure. The substantial gain from iteration 1 (4.2 → 4.6) and the plateau thereafter suggest that omission is a first-order failure mode of single-pass LLM generation in high-information-density medical contexts — a finding that likely generalizes to other long-form structured generation tasks.
