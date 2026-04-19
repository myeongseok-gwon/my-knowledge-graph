---
type: entity
entity_type: method
read: true
aliases:
  - Randomized Field Experiment
  - RCT
  - Randomized Controlled Trial
---

# Field Experiment

## Description

A field experiment is a research design in which participants are randomly assigned to treatment and control conditions in a ==naturalistic (real-world) setting==, as opposed to a laboratory. In IS research, field experiments are valued for their high ==ecological validity== — they reveal how interventions work in authentic contexts where participants retain their normal discretion over behavior. Field experiments combine the causal identification strength of randomization with the external validity of real-world settings.

## Variants & Tools

- **Between-subjects**: Each participant experiences only one condition (most common)
- **Within-subjects**: Each participant experiences all conditions (crossover design)
- **Cluster-randomized**: Randomization occurs at the group level (e.g., classroom)
- **Pre-registration**: Increasingly required; studies are registered on platforms like OSF or AEA RCT Registry before data collection
- **Power analysis**: Standard practice to determine required sample size given expected effect sizes

## Papers in This Wiki

- [[li_etal2026_chatgpt_learning]] — Primary method. Pre-registered between-subjects design with three conditions (BING, BASE-GPT, GD-GPT). N=583 students across 12 courses over four semesters. Embedded in regular class sessions with practice and exam phases. Pre-survey established balance; power analysis based on pilot data.

## Methodological Considerations

- ==**Randomization balance**==: Must verify that treatment and control groups are comparable on observables (randomization checks)
- ==**Compliance**: In field settings, participants may not always comply with assigned treatment; intent-to-treat (ITT) analysis provides conservative estimates==
- **Ecological validity vs. control**: Field experiments sacrifice some control for realism; monitoring helps ensure protocol compliance
- **Ethical concerns**: Especially in educational settings, researchers must ensure no group is systematically disadvantaged
- ==**Hawthorne effects**==: Awareness of being studied may alter behavior; design should minimize salience of experimental conditions

## Notes

Field experiments are considered the gold standard for causal inference in IS and are increasingly published in top journals (MISQ, ISR, Management Science). In technology-mediated learning research, they are particularly valuable because they capture how students actually use learning tools when given discretion, rather than how they use them when directed.
