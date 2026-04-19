---
read: true
type: entity
entity_type: method
aliases:
  - DiD
  - DID
  - Diff-in-Diff
---

# Difference-in-Differences

## Description

Difference-in-Differences (DiD) is a quasi-experimental econometric technique used to estimate causal effects by comparing changes in outcomes over time between a treatment group and a control group. The method relies on the parallel trends assumption: absent treatment, the treatment and control groups would have followed the same trajectory. DiD eliminates time-invariant unobserved heterogeneity (through differencing across time) and common time trends (through differencing across groups), isolating the treatment effect as the difference in the differences.

## Variants & Tools

- **Two-way fixed effects DiD**: Includes individual and time fixed effects; the standard panel data implementation
- **Event study / relative time model**: Estimates dynamic treatment effects across multiple pre- and post-treatment periods to test for pre-trends and temporal dynamics
- **Staggered DiD**: For settings where treatment occurs at different times for different units (Callaway & Sant'Anna, Sun & Abraham estimators)
- **Software**: Stata (reghdfe, did_multiplegt), R (fixest, did), Python (linearmodels)

## Papers in This Wiki

- [[sun_etal2025_voice_ai]] — primary analysis: DiD with individual and week fixed effects on PSM-matched sample to estimate the effect of voice AI adoption on consumer spending; also uses event study specification for temporal dynamics

## Methodological Considerations

- Requires the parallel trends assumption, typically validated through placebo tests and pre-trend analysis
- Often combined with [[Propensity Score Matching]] to improve covariate balance between treatment and control groups
- Robust standard errors should be clustered at the unit of treatment assignment
- Recent methodological advances (de Chaisemartin & D'Haultfoeuille 2020, Goodman-Bacon 2021) highlight issues with two-way FE estimators under staggered adoption and heterogeneous treatment effects

## Notes
