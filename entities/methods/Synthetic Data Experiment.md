---
type: entity
entity_type: method
read: false
aliases:
  - "Synthetic Data Generation"
  - "Simulation Experiment"
---

# Synthetic Data Experiment

## Description

A research design where data are generated from a known, controlled data-generation process rather than collected from real-world observations. Synthetic data experiments allow researchers to isolate specific factors of interest while holding all other aspects constant. They are particularly valuable for evaluating LLMs because publicly available datasets may have been part of the model's training data (data contamination), making evaluation on real datasets unreliable.

## Variants & Tools

- **Parametric simulation**: Data generated from a specified parametric model (e.g., linear, polynomial) with controlled noise levels.
- **Agent-based simulation**: Synthetic agents interact according to defined rules to produce emergent data patterns.
- **Tools**: Python (NumPy, SciPy for random data generation), R, MATLAB.
- **Key parameters**: Data-generation function, number of variables, distributional assumptions, sample size, noise level, random seed.

## Papers in This Wiki

- [[liu_etal2025_llm_robustness]] — primary research design | Linear DGP with p=10 variables, X_i ~ N(0,1) or exp(1), β_i ~ Unif[0,1], ε ~ N(0, 0.01); 4,000 training + 1,000 testing instances; repeated 100 times for TabPFN analyses

## Methodological Considerations

- **Internal validity**: High — the true data-generating process is known, enabling precise evaluation of model behavior.
- **External validity**: Lower — synthetic data may not capture complexities of real-world datasets.
- **Data contamination avoidance**: Critical advantage when evaluating LLMs, which may have seen public benchmarks during pre-training.
- **Replicability**: Fully reproducible given the same random seeds and parameters.
- **Simplicity as feature**: Using a simple DGP (e.g., linear) means any observed model failures reflect fundamental limitations rather than task difficulty.

## Notes

Liu et al. (2025) deliberately chose a simple linear data-generation process so that any observed robustness failures would be attributable to LLM limitations rather than task complexity. This is a strong methodological choice for making the "minimum viable critique" — if LLMs fail on easy tasks, the concern is even greater for hard ones.
