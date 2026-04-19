---
read: false
type: entity
entity_type: method
aliases:
  - "BMA"
  - "Bayesian Averaging"
  - "Bayesian Combination"
---

# Bayesian Model Averaging

## Description

Bayesian Model Averaging (BMA) is a statistical technique that combines predictions from multiple models or sources by weighting each according to its estimated precision (inverse of uncertainty). Rather than selecting a single best model, BMA acknowledges uncertainty across models and produces predictions that are calibrated to the relative reliability of each source. In AI-human hybrid contexts, BMA provides a principled framework for combining algorithmic predictions with human judgments.

## Variants & Tools

- **Model averaging**: Weights multiple candidate models by posterior model probability
- **Prediction combination**: Weights predictions from different sources (e.g., AI and human) by inverse variance
- **Software**: BMS/BMA (R), custom implementations common for hybrid systems

## Papers in This Wiki

- [[chakraborty_etal2025_persuasion_ai]] — AI-human hybrid: Bayesian weighted average of Random Forest prediction and human evaluator score(s); AI uncertainty estimated via Jackknife-after-Bootstrap (Wager et al. 2014); human uncertainty from cross-judge variance; weights shift toward AI when AI confidence is high and toward human when AI uncertainty is high

## Methodological Considerations

- Requires well-calibrated uncertainty estimates from each source
- For AI models, uncertainty estimation methods include bootstrap, Jackknife-after-Bootstrap, conformal prediction, and ensemble disagreement
- For human evaluators, inter-rater variability provides a natural uncertainty measure
- The method naturally handles heterogeneous precision: when one source is very uncertain for a particular instance, the other source dominates
- Produces more robust predictions than either source alone when uncertainties are well-estimated

## Notes

In Chakraborty et al. (2025), the Bayesian hybrid achieves 67% workforce quality improvement vs. 40% for AI alone, with 78% of the improvement attributable to the human input itself and 22% from the synergistic Bayesian combination.
