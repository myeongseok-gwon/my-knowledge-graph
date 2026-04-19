---
type: entity
entity_type: metric
read: false
aliases:
  - "F1"
  - "F-Measure"
  - "F1-Score"
metric_type: "classification"
range: "[0, 1]"
direction: "higher-is-better"
---

# F1 Score

## Definition

The harmonic mean of precision and recall for a binary classifier:

F1 = 2 × (Precision × Recall) / (Precision + Recall)

Precision = TP / (TP + FP); Recall = TP / (TP + FN).

F1 punishes extreme imbalance between precision and recall — a classifier that achieves high recall by predicting positive for everything will be penalized through low precision. For multi-class problems, macro-F1 averages F1 across classes equally, while weighted F1 weights by class frequency.

## Interpretation

- **F1 = 1.0**: Perfect classification (no false positives or negatives).
- **F1 = 0.0**: No true positives were recovered (either zero recall or zero precision).
- **F1 around 0.9+**: Typically considered strong performance, though the threshold is domain-dependent.
- **Comparison across studies**: Only meaningful when class balance, labeling scheme, and the positive-class definition are identical.

F1 is the standard headline metric when precision and recall are both important and class balance is moderate. For severe imbalance, area under the precision-recall curve (AUPRC) is often preferred.

## Papers in This Wiki

- [[cheng_etal2025_lexma]] — primary outcome metric | LEXMA F1 = 0.897 (expert prompt) / 0.893 (consumer prompt); outperforms raw Qwen3-4B (0.723/0.726) and GPT-5 (0.730/0.771); approaches XGBoost (0.917) on HMDA mortgage approval classification

## Related Metrics

- [[Accuracy]] — complementary; F1 is more informative when classes are imbalanced or the minority class is of primary interest

## Notes

For LLM-based decision systems, F1 has become the default benchmark against tabular ML baselines. Cheng et al. (2025) report F1, accuracy, precision, and recall separately so that readers can see trade-offs between classes, and use binary decision correctness (whether the predicted label matches ground truth) as the reward signal during GRPO reinforcement-learning fine-tuning.
