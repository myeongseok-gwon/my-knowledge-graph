---
type: entity
entity_type: method
read: true
aliases:
  - Mediation
  - Indirect Effects
---

# Mediation Analysis

## Description

Mediation analysis is a statistical method used to investigate the mechanisms or pathways through which an independent variable affects a dependent variable. It tests whether the effect of X on Y operates through an intermediate variable M (the mediator). When X → M → Y is established, M is said to mediate the relationship between X and Y. The indirect effect (X → M × M → Y) quantifies the portion of X's effect on Y that operates through the mediator.

## Variants & Tools

- **Baron & Kenny (1986)**: Classic four-step approach (==largely superseded==). Y ~ X, M  ~ X, Y ~ M, indirect effect (Y ~ X + M then the original effect of X decreases or be insignificant)
- **Bootstrapping**: Modern approach using resampling to estimate confidence intervals for indirect effects; does not assume normality of the indirect effect distribution
- **Sobel test**: Analytical test for indirect effects (assumes normality)
- **Conditional indirect effects**: Indirect effects estimated within specific subgroups or at specific moderator values
- **Multiple mediators**: Parallel or serial mediation models testing multiple pathways simultaneously
- **Software**: PROCESS macro (SPSS/SAS), lavaan (R), Mplus, Stata's `mediate` command

## Papers in This Wiki

- [[li_etal2026_chatgpt_learning]] — Used bootstrapping to test three mediating mechanisms of GD-GPT's effect on learning: practice time (indirect effect=0.943, p=0.003), follow-up questions (indirect effect=9.138, p<0.001), and critical engagement (BLEU indirect effect=3.467, p=0.019).

## Methodological Considerations

- **Causal interpretation**: Mediation analysis implies a causal sequence (X → M → Y); requires strong theoretical justification for the proposed pathway
- **Temporal ordering**: Ideally, X, M, and Y should be measured at different time points to support causal claims
- **Confounding**: Unmeasured confounders of the M → Y relationship can bias indirect effect estimates
- **Bootstrapping**: Preferred over Sobel test because it does not require normality assumption for the sampling distribution of the indirect effect
- **Effect size**: Report both indirect and total effects to contextualize the mediator's explanatory contribution

## Notes

Mediation analysis is widely used in IS behavioral research to unpack "why" effects occur. In technology-mediated learning studies, it helps identify the specific cognitive and behavioral processes through which design interventions improve or harm learning outcomes.
