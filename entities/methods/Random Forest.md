---
read: true
type: entity
entity_type: method
aliases:
  - RF
---

# Random Forest

## Description

Random Forest is an ensemble machine learning method that constructs multiple decision trees during training and outputs the average prediction (regression) or majority vote (classification) across all trees. Each tree is trained on a bootstrap sample of the data with a random subset of features considered at each split, reducing overfitting and improving generalization compared to individual decision trees. Random Forest provides built-in feature importance measures and handles nonlinear relationships and feature interactions without explicit specification.

## Variants & Tools

- **Classification vs. Regression**: Classification RF for categorical outcomes; Regression RF for continuous outcomes
- **Feature importance**: Mean Decrease in Impurity (Gini importance), permutation importance, or [[SHAP]] values for more granular interpretation
- **Software**: scikit-learn (Python), randomForest/ranger (R), Weka (Java)
- **Key hyperparameters**: number of trees (n_estimators), max features per split, max depth, min samples per leaf

## Papers in This Wiki

- [[chakraborty_etal2025_persuasion_ai]] — primary AI model: selected over SVM and XGBoost via 4-fold cross-validation; achieves AUC 73.9% for top-25% candidate selection; combined with [[SHAP]] for feature importance analysis
- [[liu_etal2025_llm_robustness]] — benchmark comparison | Used as a canonical tabular supervised learning baseline; task-irrelevant prediction sensitivity of only 0.01%–0.15% (attributable to algorithmic randomness), contrasted against LLMs' 0.07%–82%

## Methodological Considerations

- Handles high-dimensional feature spaces and nonlinear relationships well
- Relatively robust to overfitting compared to individual trees, but cross-validation is still essential
- Feature importance can be biased toward high-cardinality features; SHAP provides more reliable importance estimates
- Not inherently interpretable—requires post-hoc explainability methods (SHAP, partial dependence plots) for "high-risk" applications like hiring
- Candidate-level (not observation-level) cross-validation splits are important when multiple observations come from the same unit to prevent data leakage

## Notes
