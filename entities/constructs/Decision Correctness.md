---
type: entity
entity_type: construct
read: false
aliases:
  - "Predictive Accuracy"
  - "Decision Accuracy"
related_theories: []
---

# Decision Correctness

## Definition

The accuracy with which an AI system's predicted decisions match ground-truth outcomes. In classification contexts, decision correctness captures whether the model produces the right label (e.g., approve vs. deny). It is treated as a necessary condition for explanation quality — an explanation is only useful if the underlying decision is correct.

## Measurement

Standard binary classification metrics:
- **F1 score**: Harmonic mean of precision and recall
- **Accuracy**: Proportion of correct predictions
- **Precision**: Proportion of predicted positives that are true positives
- **Recall**: Proportion of actual positives correctly identified

In Cheng et al. (2025), decision correctness is also used as a reward signal for reinforcement learning (binary reward: 1 if predicted decision matches ground truth, 0 otherwise).

## Papers in This Wiki

- [[cheng_etal2025_lexma]] — DV | LEXMA achieves F1 of 0.897 (expert) and 0.893 (consumer) on HMDA mortgage approval, outperforming GPT-5 (0.730/0.771) and approaching XGBoost (0.917)

## Related Constructs

- [[Prediction Robustness]] — related; decision correctness measures average accuracy while robustness measures sensitivity to irrelevant input variations
- [[Explanation Quality]] — decision correctness is a prerequisite for meaningful explanation quality

## Notes

In explainable AI research, decision correctness and explanation quality are often in tension. LLMs that simply generate post hoc narratives can produce fluent but unfaithful rationales (Turpin et al., 2023). Cheng et al. (2025) address this by embedding explanations in the prediction pipeline itself — the model reasons, explains, then predicts — so that accuracy rewards flow through the explanation tokens, coupling correctness with faithful explanations.
