---
read: true
type: entity
entity_type: method
aliases:
  - FE Regression
  - Fixed Effects Model
  - Panel Regression
---

# Fixed Effects Regression

## Description

Fixed Effects Regression is an econometric method for panel data that controls for unobserved, time-invariant heterogeneity across units by including unit-specific intercepts (fixed effects). By differencing out unit-level means, the method eliminates omitted variable bias from any time-invariant confounders, whether observed or unobserved. It is widely used in IS research for causal inference from observational panel data.

## Variants & Tools

- ==**Individual fixed effects**: Control for unit-level heterogeneity (e.g., consumer, firm, judge)==
- ==**Time fixed effects**: Control for common temporal shocks==
- ==**Two-way fixed effects**: Both individual and time FEs simultaneously==
- **High-dimensional fixed effects**: Multiple sets of FEs (e.g., judge + interviewer + time)
- **Software**: Stata (reghdfe, xtreg), R (fixest, plm), Python (linearmodels)

## Papers in This Wiki

- [[sun_etal2025_voice_ai]] — primary analysis: two-way FE (individual + week) in DiD estimation on PSM-matched sample
- [[chakraborty_etal2025_persuasion_ai]] — latent ability estimation: OLS with judge and interviewer fixed effects to extract candidate's latent sales ability from panel of evaluator scores
- [[li_etal2026_chatgpt_learning]] — primary analysis: linear regression with problem fixed effects to control for heterogeneity across practice/exam problems; used throughout all treatment effect and mechanism analyses

## Methodological Considerations

- Only identifies effects from within-unit variation; cannot estimate effects of time-invariant variables
- Assumes strict exogeneity of regressors conditional on fixed effects
- Clustering standard errors at the unit level is standard practice
- With many FEs, incidental parameters bias may arise in nonlinear models (logit, probit) but not in linear models
- Hausman test can compare fixed vs. random effects specifications

## Notes
