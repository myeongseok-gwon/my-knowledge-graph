---
read: true
type: entity
entity_type: method
aliases:
  - Ordinary Least Squares
  - Linear Regression
  - Multiple Regression
---

# OLS Regression

## Description

Ordinary Least Squares (OLS) regression estimates the parameters of a linear model by ==minimizing the sum of squared residuals between observed and predicted values==. It is the most widely used regression technique in social science research, providing estimates of the linear relationship between independent variables and a continuous dependent variable. OLS assumes ==linearity, independence of errors, homoscedasticity, normality of residuals, and no perfect multicollinearity.==

## Variants & Tools

- **Clustered standard errors**: Adjusts standard errors for within-group correlation (e.g., team-level or firm-level clustering), relaxing the independence assumption. Common in education research where students are nested in classrooms or teams.
- **Robust standard errors (Huber-White)**: Corrects for heteroscedasticity without specifying its form.
- **Interaction models**: Include product terms between independent variables to test moderation hypotheses.
- **Software**: Stata (`regress`, `reg cluster()`), R (`lm()`, `sandwich` package), Python (`statsmodels`), SPSS.

## Papers in This Wiki

- [[bapna_etal2025_agentic_ai_analytics]] — Primary analysis. Three OLS models with team-level clustered standard errors: (1) main effect of AI usage on exam scores, (2) prior GPA predicting AI usage, (3) interaction model testing moderation. N = 425, Adj. R² = 0.529–0.547.

## Methodological Considerations

- OLS estimates associations, not causal effects, unless combined with identification strategies (e.g., instruments, natural experiments, falsification tests).
- Clustered standard errors require a sufficient number of clusters (typically 30+) for reliable inference.
- Interaction terms require careful interpretation: main effects represent conditional effects at the reference point of the moderator, not unconditional averages.
- Demeaning moderator variables improves interpretability of main effects in interaction models.
- Robustness checks (subsample analysis, additional controls, falsification tests) strengthen causal claims in observational designs.

## Notes

Bapna et al. (2025) demonstrate thorough use of OLS with several best practices: demeaning the moderator (prior GPA), clustering standard errors at the team level, and conducting extensive robustness checks including subsample splits, ceiling effect tests, observational learning controls, additional demographic controls (GMAT, work experience), and a falsification test using pre-treatment GPA as a placebo outcome.
