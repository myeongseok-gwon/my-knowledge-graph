---
type: entity
entity_type: construct
read: false
aliases:
  - "Prediction Sensitivity"
  - "Task-Irrelevant Sensitivity"
related_theories: []
---

# Task-Irrelevant Prediction Sensitivity

## Definition

The degree to which a predictive model's outputs change in response to variations in data representation that are fundamentally irrelevant to the underlying prediction task. Introduced by Liu et al. (2025) as a metric for evaluating whether LLMs are principled data-fitting tools. Formally defined as the percentage change in Mean Absolute Error (MAE) after applying a task-irrelevant variation: (MAE_change − MAE_base) / MAE_base × 100.

Task-irrelevant variations include changes to variable names, variable (column) order, example (row) order, number of decimal digits, and data format (e.g., natural language vs. JSON) — none of which alter the actual data or the data-fitting task.

## Measurement

- **Metric**: Percentage change in MAE between baseline and varied conditions
- **Variations tested**: Variable names, variable order, row order, number of digits, data format
- **Baseline control**: Re-running identical settings to measure sensitivity attributable to token generation randomness (Δ_rand), compared against sensitivity from task-irrelevant changes (Δ_change) via one-sided paired t-tests

## Papers in This Wiki

- [[liu_etal2025_llm_robustness]] — DV | Operationalized as % MAE change across five types of task-irrelevant variations; values ranged from 0.07% to 82%

## Related Constructs

- [[Prediction Robustness]] — inverse concept; robustness is the absence of task-irrelevant prediction sensitivity

## Notes

This construct highlights a fundamental gap between LLMs and traditional supervised learning techniques. Canonical methods (linear regression, LASSO, SVR) are by design invariant to these representational changes. Even stochastic methods like Random Forest show sensitivity of only 0.01%–0.15%, attributable entirely to algorithmic randomness. The construct is particularly relevant for IS researchers considering LLMs as analytical tools — prediction sensitivity means that idiosyncratic representational choices by different researchers could produce different results from the same data, worsening the reproducibility crisis.
