---
type: entity
entity_type: construct
read: false
aliases:
  - "Robustness"
  - "Prediction Invariance"
related_theories: []
---

# Prediction Robustness

## Definition

The property of a predictive model whereby its outputs remain stable (invariant) when subjected to changes in data representation that do not alter the underlying prediction task. In the context of LLMs for data fitting, robustness means that changing variable names, reordering rows or columns, adjusting decimal precision, or switching data formats should not materially affect predictions. Liu et al. (2025) argue that robustness is a basic requirement for any principled data-fitting tool, analogous to expecting a calculator to produce the same sum regardless of the order in which numbers are entered.

## Measurement

Operationalized as the inverse of [[Task-Irrelevant Prediction Sensitivity]]. A fully robust model would show 0% sensitivity across all task-irrelevant variations. Traditional supervised learning techniques achieve near-perfect robustness by design; LLMs do not.

## Papers in This Wiki

- [[liu_etal2025_llm_robustness]] — DV (conceptual) | Evaluated across GPT-4o-mini, Llama-3-8B-instruct, and TabPFN; none achieved full robustness

## Related Constructs

- [[Task-Irrelevant Prediction Sensitivity]] — inverse operationalization

## Notes

Robustness is generally taken for granted in traditional supervised learning. The significance of this construct for IS research is that it exposes a hidden assumption: when IS researchers use LLMs for prediction tasks, representational choices that seem inconsequential (variable naming conventions, data ordering) can substantially alter results. This has direct implications for replicability of LLM-based analyses.
