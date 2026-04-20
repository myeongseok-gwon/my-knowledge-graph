---
type: entity
entity_type: method
read: false
aliases:
  - "Self-Evaluation"
  - "Self-Refinement"
  - "Self-Critique Loop"
  - "Closed-Loop Self-Evaluation"
---

# Iterative Self-Evaluation

## Description

An inference-time technique in which a Large Language Model repeatedly critiques and revises its own output against segmented input or a task-specific rubric, stopping when the model judges the output complete or a maximum number of iterations is reached. Distinct from chain-of-thought: CoT adds a single reasoning pass, while ==self-evaluation runs *multiple generate-then-check cycles* in a closed loop, each cycle re-ingesting the current draft together with fresh context (input segments, rubric items, retrieved knowledge)==. Conceptually related to [[Reflexion]] and SelfCheckGPT, but task-internal and does not rely on external databases or multiple stochastic samples.

## Variants & Tools

- **Segmented self-evaluation** (Li et al., 2026): decompose the original input into entities/events; for each segment, check whether its content is reflected in the current draft; update the draft if not; terminate after a full-input completeness check or N iterations.
- **Reflexion**: agent-style self-reflection that converts tool / task feedback into verbal memory used to re-plan.
- **SelfCheckGPT**: compares multiple stochastic generations of the same prompt to detect factual inconsistency without external databases.
- **LLM-as-Critic**: a separate critic model (or prompt) evaluates and revises outputs — orthogonal to self-evaluation but often combined.
- **Key parameters**: max iterations (Li et al. empirically set to 3 after observing diminishing returns), segmentation granularity, completion criterion.

## Papers in This Wiki

- [[li_etal2026_discharge_summary]] — proposed method | Novel self-evaluation mechanism for discharge summary generation, motivated by Kahneman's System 1 / System 2 distinction. ==Re-feeds the draft together with each HIS data segment to detect omissions==; terminates when a final completeness check passes or after 3 iterations. Delivers ROUGE-L +69.6% / +0.4% and BERTScore +6.9% / +4.1% over few-shot / CoT baselines; converges within ~3 iterations (BERTScore 0.893→0.923 after iteration 1, marginal gains thereafter). Adds ~3.3× inference overhead (25s single-pass → 83s full loop) — small vs. 30–50 min manual drafting.

## Methodological Considerations

- **When it helps most**: ==Long-form generation from structured sources where **omission** is the dominant failure mode== (medical summaries, legal briefs, compliance reports). Segmented self-evaluation gives the model an explicit checklist to verify against.
- **Convergence**: Empirically rapid — most gains in iteration 1, marginal in iteration 2, plateau by iteration 3. Fix N=3 as a practical default.
- **Compute cost**: Multiplicative in iterations × segments. Budget carefully for latency-sensitive settings.
- **Failure mode**: If the initial draft contains *fabrications* (not just omissions), re-feeding can reinforce them. Li et al. (2026) observe ~6% minor factual inconsistency remains post-loop — human-in-the-loop review is still recommended.
- **Composability**: Orthogonal to fine-tuning. Li et al. show fine-tuning (DoRA) and self-evaluation provide **additive** gains, not competing optimizations.

## Notes

Self-evaluation is the natural next step after CoT in the hierarchy of inference-time techniques: a single reasoning pass is replaced by a closed-loop generate-check-revise cycle that explicitly targets completeness and factual alignment. Li et al.'s (2026) framing as a "System 2" companion to the model's default "System 1" draft generation (drawing on [[Dual Process Theory]]) is a clean design metaphor, and their empirical finding that fine-tuning and self-evaluation are *synergistic* rather than substitutable is an important result for practitioners building production LLM pipelines — these two investments compound rather than overlap.
