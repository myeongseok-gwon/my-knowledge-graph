---
type: entity
entity_type: metric
read: false
aliases:
  - "Classification Accuracy"
  - "Factual Accuracy"
metric_type: "classification / human-rated qualitative"
range: "[0, 1] (classification) / [1, 5] (Likert)"
direction: "higher-is-better"
---

# Accuracy

## Definition

The proportion of predictions that match the ground-truth label:

Accuracy = (TP + TN) / (TP + TN + FP + FN)

Accuracy treats all correct predictions equally regardless of class membership, which makes it an intuitive but potentially misleading metric on imbalanced datasets (a classifier that always predicts the majority class can achieve high accuracy without learning anything useful).

## Interpretation

- **Accuracy = 1.0**: All predictions correct.
- **Majority-class baseline**: On an imbalanced dataset, the floor is the majority-class prevalence (e.g., 75% if 75% of cases are approved). Any useful model must exceed this.
- **Always report alongside F1**: On imbalanced data, accuracy can mask poor minority-class performance.

## Papers in This Wiki

- [[cheng_etal2025_lexma]] — primary outcome metric | LEXMA accuracy = 0.845 (expert) / 0.825 (consumer) on HMDA mortgage approval; outperforms GPT-5 (0.639/0.679) and raw Qwen (0.627/0.632); approaches XGBoost (0.875). Reported alongside F1 to verify that gains are not concentrated on the majority class.
- [[li_etal2026_discharge_summary]] — human-rated qualitative dimension (1–5 Likert, not classification accuracy) | Physicians and medical researchers rate factual accuracy of AI-generated discharge summaries; best model (Qwen2-7B + DoRA + Self-Evaluation) reaches 4.8 ± 0.19 vs. human-written 4.8 ± 0.11 (Fleiss' κ = 0.81); ~6% of generated summaries contain at least one minor factual inconsistency, none critical.

## Related Metrics

- [[F1 Score]] — complementary; F1 is preferred when class balance is skewed, accuracy is intuitive when classes are roughly balanced

## Notes

For binary decisions with class-balanced training sets (e.g., LEXMA's 50/50 oversampled training data), accuracy tracks F1 closely. For real-world deployment with natural class prevalence, accuracy can overstate minority-class performance, so IS researchers should report both.
