---
type: source
source_type: paper
title: "Robustness is Important: Limitations of LLMs for Data Fitting"
authors:
  - Hejia Liu
  - Mochen Yang
  - Gediminas Adomavicius
year: 2025
journal: arXiv Working Paper
doi: 10.48550/arxiv.2508.19563
abstract: Large Language Models (LLMs) are being applied in a wide array of settings, well beyond typical language-oriented use cases. In particular, LLMs are increasingly used as a plug-and-play method for fitting data and generating predictions. Prior work has shown that LLMs, via in-context learning or supervised fine-tuning, can perform competitively with many tabular supervised learning techniques on predictive performance. However, we identify a critical vulnerability of using LLMs for data fitting — making changes to data representation that are completely irrelevant to the underlying learning task can drastically alter LLMs' predictions on the same data. For example, simply changing variable names can sway the size of prediction error by as much as 82% in certain settings.
theories: []
constructs:
  - Task-Irrelevant Prediction Sensitivity
  - Prediction Robustness
methods:
  - In-Context Learning
  - Supervised Fine-Tuning
  - Synthetic Data Experiment
read: true
status: processed
date_added: 2026-04-13
raw_path: raw/papers/2508.19563v3.pdf
---

# Robustness is Important: Limitations of LLMs for Data Fitting

**Hejia Liu, Mochen Yang, Gediminas Adomavicius (2025).** *arXiv Working Paper.*
DOI: 10.48550/arxiv.2508.19563

## Summary

This paper provides a critical assessment of using Large Language Models (LLMs) as data-fitting tools — a growing practice where LLMs serve as plug-and-play replacements for traditional tabular supervised learning techniques (e.g., linear regression, random forest, MLP) to generate numerical predictions. Using synthetic data generated from a controlled linear process, the authors evaluate both general-purpose LLMs (GPT-4o-mini, Llama-3-8B-instruct) and a state-of-the-art tabular foundation model (TabPFN) across in-context learning (ICL) and supervised fine-tuning (SFT) settings.

The authors confirm that LLMs can achieve competitive predictive performance, particularly under SFT. However, they reveal a fundamental vulnerability: task-irrelevant variations — such as changing variable names, reordering columns or rows, altering decimal precision, or switching data format (natural language vs. JSON) — can dramatically alter LLM predictions, with error swings as large as 82%. Traditional supervised learning techniques are essentially unaffected by such changes. Critically, this sensitivity cannot be attributed to randomness in token generation (confirmed via paired t-tests) and cannot be mitigated through prompt engineering.

By examining attention scores in Llama-3-8B-instruct, the authors discover a "U-shaped" attention pattern: ==output tokens disproportionately attend to training examples at the beginning and end of the prompt==, and to variable names/values at the beginning and end of each example. This non-uniform attention provides a mechanistic explanation for why ==positional changes== in task-irrelevant elements cause prediction shifts. Even TabPFN, which explicitly engineers attention mechanisms for row/column invariance, is not fully immune. The paper concludes that current LLMs lack the basic robustness required of a principled data-fitting tool, raising concerns for reproducibility and reliability in scientific and applied contexts.

## Theories

This paper is atheoretical — it does not formally test, extend, or propose IS theories. The authors reference **Selective Attention Theory** (Broadbent, 1958) as a cognitive analogy for what LLMs lack: the ability to distinguish task-relevant from task-irrelevant information. The paper's contribution is primarily methodological and empirical.

## Constructs

| Construct                                  | Role            | Measurement                                                                                               |
| ------------------------------------------ | --------------- | --------------------------------------------------------------------------------------------------------- |
| [[Task-Irrelevant Prediction Sensitivity]] | DV              | % change in MAE after applying task-irrelevant variation: (MAE_change − MAE_base) / MAE_base × 100        |
| [[Prediction Robustness]]                  | DV (conceptual) | Inverse of prediction sensitivity; operationalized via stability of MAE across task-irrelevant variations |

## Methods

- **Research Design**: [[Synthetic Data Experiment]] — controlled linear data generation process (p=10 variables, 4,000 training / 1,000 testing instances)
- **Analysis**: [[In-Context Learning]] (few-shot prompting with 10, 20, 500 examples) and [[Supervised Fine-Tuning]] (4,000 instances); benchmarked against linear regression, LASSO, SVR, [[Random Forest]], k-NN, MLP
- **Sample**: Synthetic data from Y = Σβ_i X_i + ε; X_i ~ N(0,1) or exp(1); β_i ~ Unif[0,1]; ε ~ N(0, 0.1²)
- **Context**: LLMs as data-fitting tools — GPT-4o-mini (close-weight), Llama-3-8B-instruct (open-weight), TabPFN (tabular foundation model)

## Key Findings

- LLMs achieve competitive predictive performance under SFT (MAE 0.12–0.13 vs. oracle linear regression 0.08), but ICL performance is substantially weaker
- Changing variable names can alter prediction error by up to **82%** (GPT-4o-mini ICL10, exp-distributed)
- Row order changes cause up to **69%** prediction sensitivity (GPT-4o-mini ICL10)
- Prediction sensitivity **cannot be attributed to token generation randomness** — paired t-tests significant at p < 0.001 for nearly all settings
- Prompt engineering (e.g., "examples are not in any particular order") **fails to mitigate** sensitivity and can actually increase it
- Attention analysis reveals **U-shaped attention distributions** — first/last rows and first/last variables within rows receive disproportionate attention from output tokens (Kruskal-Wallis p < 0.001)
- Even TabPFN, with purpose-built attention mechanisms for invariance, shows 0.20%–3.04% sensitivity — still exceeding canonical ML baselines
- Compounding multiple task-irrelevant changes produces unpredictable sensitivity levels

## Key Figures

![[liu_etal2025_attention_distributions.png]]

**Figure 1**: U-shaped attention distributions by rows, variable names, and variable values in Llama-3-8B-instruct (ICL10 setting). First and last positions receive disproportionately more attention from output tokens, explaining prediction sensitivity to positional changes.

## Notes
