---
read: true
type: entity
entity_type: method
aliases:
  - IV
  - IV Estimation
  - 2SLS
  - Two-Stage Least Squares
---

# Instrumental Variable

## Description

The Instrumental Variable (IV) method is an econometric technique used to estimate causal effects when the treatment variable is endogenous—correlated with unobserved factors that also affect the outcome. An instrument is a variable that (1) is correlated with the endogenous treatment (relevance), (2) affects the outcome only through the treatment (exclusion restriction), and (3) is not correlated with unobserved confounders (exogeneity). The ==most common implementation is Two-Stage Least Squares== (2SLS), where the first stage predicts the treatment using the instrument, and the second stage uses the predicted treatment to estimate the causal effect.

## Variants & Tools

- **2SLS (Two-Stage Least Squares)**: Standard IV implementation
- **LIML (Limited Information Maximum Likelihood)**: More robust to weak instruments
- **GMM (Generalized Method of Moments)**: For overidentified models with multiple instruments
- **Software**: Stata (ivregress, ivreg2), R (ivreg, AER), Python (linearmodels)

## Papers in This Wiki

- [[sun_etal2025_voice_ai]] — ==robustness check: IV approach using random coupon allocation as an instrument for Genie adoption in a supplementary dataset; results qualitatively consistent with the main PSM-DiD findings==

## Methodological Considerations

- Finding valid instruments is the central challenge; the exclusion restriction is untestable
- Weak instruments (low first-stage F-statistic) lead to biased and inconsistent estimates; Stock-Yogo critical values or effective F-statistics should be reported
- IV estimates a Local Average Treatment Effect (LATE) for compliers, which may differ from the Average Treatment Effect (ATE)
- Over-identification tests (Hansen J) can assess instrument validity when multiple instruments are available
- Natural experiments, policy changes, and random assignment mechanisms are common sources of instruments in IS research

## Notes
