---
read: true
type: entity
entity_type: method
aliases:
  - PSM
---

# Propensity Score Matching

## Description

Propensity Score Matching (PSM) is a statistical technique used to reduce selection bias in observational studies by matching treated and untreated units based on their estimated probability (propensity score) of receiving treatment, conditional on observed covariates. By comparing outcomes between matched pairs with similar propensity scores, PSM approximates the conditions of a randomized experiment, enabling more credible causal inference from non-experimental data.

## Variants & Tools

- **==Nearest-neighbor matching==**: Matches each treated unit to the closest control unit(s) by propensity score (with or without replacement)
- **==Caliper matching==**: Restricts matches to within a specified distance on the propensity score
- **==Kernel matching==**: Uses a weighted average of all control units, with weights inversely proportional to distance
- **Propensity score estimation**: Typically via logit or probit regression
- **Software**: Stata (psmatch2, teffects), R (MatchIt, Matching), Python (causalml)

## Papers in This Wiki

- [[sun_etal2025_voice_ai]] — sample construction: 1:5 nearest-neighbor matching with replacement using logit-estimated propensity scores based on demographics and granular category-level purchase behavior; matched 693 adopters with 3,192 controls

## Methodological Considerations

- Only controls for observed confounders; unobserved confounders remain a threat (unlike IV or RDD)
- Covariate balance should be verified post-matching (standardized differences, t-tests)
- Common support condition must be satisfied—units outside the overlap region of propensity score distributions should be excluded
- Often combined with [[Difference-in-Differences]] for doubly robust estimation
- Granularity of matching covariates matters: Sun et al. (2025) used category-level purchase behavior and smart device browsing history to improve match quality

## Notes
