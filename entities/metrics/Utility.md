---
type: entity
entity_type: metric
read: false
aliases:
  - "Practical Usefulness"
metric_type: "human-rated qualitative (Likert)"
range: "[1, 5]"
direction: "higher-is-better"
---

# Utility

## Definition

The practical usefulness of a generated text for its intended downstream purpose, as judged by human evaluators. In clinical summarization: how well the summary supports **continuing care and patient understanding**. Typically elicited as a **1–5 Likert rating** and intended to capture practical value beyond correctness and completeness — would a clinician (or patient) actually use this document?

## Interpretation

- **Higher is better**, 1 (not useful) to 5 (highly useful in real workflows).
- Different from accuracy and completeness: a summary can be correct and complete yet awkwardly organized, illegibly dense, or misaligned with workflow needs, and score low on utility.
- Utility ratings are particularly sensitive to **rater perspective** (physicians vs. patients vs. compliance officers) — report rater composition and inter-rater agreement.

## Papers in This Wiki

- [[li_etal2026_discharge_summary]] — human-rated practical dimension | Six evaluators (3 licensed physicians, 3 medical researchers), 1–5 Likert, Fleiss' κ = 0.82. Human-written references scored 4.8 ± 0.16; best AI model scored 4.4 ± 0.18. The gap with completeness and accuracy (where AI approaches parity) suggests that clinical phrasing and workflow fit remain where human-written summaries retain the clearest advantage.

## Related Metrics

- [[Accuracy]] — factual prerequisite for utility, but not sufficient.
- [[Completeness]] — coverage prerequisite; incomplete summaries cannot be maximally useful.
- **Relevance & Clarity** (not yet an entity page) — overlapping dimension capturing readability and logical flow.

## Notes

Utility is the most holistic human-rated dimension and, unsurprisingly, the one where AI-generated summaries in Li et al. (2026) retain the largest gap versus human references (4.4 vs. 4.8). This is consistent with a broader pattern in generative-AI evaluation: automatic metrics and narrow human ratings converge on near-parity with humans, while holistic judgments of downstream workflow fit lag. For IS researchers, utility is the most policy-relevant dimension when deciding whether AI-generated artifacts can be deployed as primary documents or must remain drafts for human finalization.
