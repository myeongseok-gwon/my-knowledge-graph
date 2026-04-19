---
read: false
type: entity
entity_type: method
aliases:
  - "SHapley Additive exPlanations"
  - "Shapley Values"
---

# SHAP

## Description

SHAP (SHapley Additive exPlanations) is a ==model-agnostic explainability== method based on cooperative game theory's Shapley values. It assigns each feature an importance value for a particular prediction by computing the average marginal contribution of that feature across all possible feature coalitions. SHAP provides both ==local explanations (why a specific prediction was made) and global explanations (which features matter most overall)==, with the desirable properties of local accuracy, missingness, and consistency.

## Variants & Tools

- **TreeSHAP**: Exact, efficient computation for tree-based models (Random Forest, XGBoost, LightGBM)
- **KernelSHAP**: Model-agnostic approximation using weighted linear regression
- **DeepSHAP**: Approximation for deep learning models
- **Software**: shap (Python), shapr (R)
- **Visualizations**: SHAP summary plots, dependence plots, force plots, interaction plots

## Papers in This Wiki

- [[chakraborty_etal2025_persuasion_ai]] — feature importance and explainability: ==SHAP analysis reveals feature group importance ordering (Content > Interactivity > Verbal Style > Nonverbal Style)==; used for individual feature impact analysis and gender heterogeneity decomposition; critical for legal explainability in high-risk AI hiring

## Methodological Considerations

- Theoretically grounded in Shapley values from cooperative game theory—the only method satisfying all four desirable axioms (efficiency, symmetry, dummy, additivity)
- Computationally expensive for non-tree models (KernelSHAP scales poorly with feature count)
- SHAP values are additive: individual feature contributions sum to the difference between the prediction and the expected value
- Particularly valuable in regulated domains (hiring, lending, healthcare) where model explainability is legally required
- Can reveal nonlinear and interaction effects that linear importance measures miss

## Notes
