---
type: source
source_type: paper
title: "LLMs for Explainable Business Decision-Making: A Reinforcement Learning Fine-Tuning Approach"
authors:
  - Xiang Cheng
  - Wen Wang
  - Anindya Ghose
year: 2025
journal: arXiv Working Paper
doi: 10.48550/arxiv.2601.04208
abstract: "Artificial Intelligence (AI) models increasingly drive high-stakes consumer interactions, such as credit approvals, yet their decision logic often remains opaque. Prevailing explainable AI techniques rely on post hoc numerical feature attributions, which fail to provide coherent narratives behind model decisions. Large language models (LLMs) present an opportunity to generate natural-language explanations, but three design challenges remain unresolved: explanations must be both decision-correct and faithful to the factors that drive the prediction; they should be able to serve multiple audiences without shifting the underlying decision rule; and they should be trained in a label-efficient way that does not depend on large corpora of human-scored explanations. To address these challenges, we introduce LEXMA (LLM-based EXplanations for Multi-Audience decisions), a reinforcement-learning-based fine-tuning framework that produces narrative-driven, audience-appropriate explanations."
theories: []
constructs:
  - Explanation Quality
  - Decision Correctness
methods:
  - Group Relative Policy Optimization
  - Supervised Fine-Tuning
  - Low-Rank Adaptation
  - Human Evaluation
datasets:
  - HMDA
metrics:
  - F1 Score
  - Accuracy
  - Flesch-Kincaid Grade Level
  - Politeness Density
read: true
status: processed
date_added: 2026-04-16
raw_path: raw/papers/2601.04208v1.pdf
---

# LLMs for Explainable Business Decision-Making: A Reinforcement Learning Fine-Tuning Approach

**Xiang Cheng, Wen Wang, Anindya Ghose (2025).** *arXiv Working Paper.*
DOI: 10.48550/arxiv.2601.04208

## Summary

This paper introduces LEXMA (LLM-based EXplanations for Multi-Audience decisions), a multi-objective fine-tuning framework that ==trains large language models to simultaneously make accurate predictions and generate audience-appropriate natural-language explanations for high-stakes business decisions==. The authors address three gaps in the explainable AI literature: ==(1) explanations must be decision-correct and faithful== to the prediction drivers, (2) they must serve ==multiple audiences (experts and consumers)== without shifting the underlying decision rule, and (3) ==training must be label-efficient==, avoiding reliance on large human-annotated explanation corpora.

LEXMA proceeds in three training stages. First, ==reflection-augmented supervised fine-tuning (SFT)== warms a Qwen3-4B model to domain vocabulary and a fixed Reasoning-to-Explanation-to-Prediction generation schema, using GPT-5-generated targets with a single reflection pass for initially incorrect cases. Second, ==Group Relative Policy Optimization (GRPO) trains a correctness adapter (ACC) using binary decision accuracy rewards, alternating between expert and consumer prompts to reduce framing sensitivity.== Third, a ==second GRPO stage trains a tone adapter (TONE) — with the ACC adapter frozen — using rule-based readability (Flesch-Kincaid Grade Level ≤ 8) and politeness density== rewards to improve consumer-facing communication style without shifting the decision boundary.

==The framework is validated on the HMDA mortgage approval dataset (1M+ applications, 41 input variables). LEXMA achieves F1 scores of 0.897 (expert) and 0.893 (consumer), substantially outperforming raw Qwen3-4B (0.723/0.726) and GPT-5 (0.730/0.771), and approaching strong tree-based baselines like XGBoost (0.917). Crucially, unlike XGBoost, LEXMA simultaneously produces case-specific narrative explanations.== Human evaluations by three loan professionals show an 80% preference rate for fine-tuned explanations, with significant improvements in risk relevance (3.4→4.4), decision appropriateness (2.2→3.9), and explainability (2.4→3.6). A Prolific consumer study (N=536 rater-loan pairs) finds 78% preference for fine-tuned explanations, with all seven quality dimensions (clarity, politeness, fairness, actionability, reasonableness, trustworthiness, satisfaction) significantly improved (all p<0.001).

## Theories

This paper does not formally test or extend established IS theories. It is positioned as a design science contribution to the explainable AI and marketing analytics literatures, introducing LEXMA as an AI artifact with validated design principles for multi-audience explainable decision-making.

## Constructs

| Construct | Role | Measurement |
|-----------|------|-------------|
| [[Decision Correctness]] | DV | F1 score, accuracy, precision, recall on binary approve/deny classification |
| [[Explanation Quality]] | DV | Expert: risk relevance, decision appropriateness, explainability (1-5 Likert); Consumer: clarity, politeness, fairness, actionability, reasonableness, trustworthiness, satisfaction (1-5 Likert) |
| Readability | Mediating quality dimension | Flesch-Kincaid Grade Level (target ≤ 8 for consumers) |
| Politeness | Mediating quality dimension | Token-level density of politeness markers per Stanford's politeness strategy taxonomy |

## Methods

- **Research Design**: Design science — AI artifact development and evaluation (computational experiment + human evaluation)
- **Analysis**: [[Group Relative Policy Optimization]] (GRPO) for reinforcement learning fine-tuning; [[Supervised Fine-Tuning]] with reflection augmentation for initialization; [[Low-Rank Adaptation]] (LoRA) for parameter-efficient training
- **Sample**: HMDA 2024 dataset — 1M+ mortgage applications; SFT uses 30,000 cases, GRPO-Step1 uses 15,000, GRPO-Step2 uses 1,000; held-out test set
- **Context**: U.S. mortgage loan approval decisions; expert audience (loan officers) and consumer audience (prospective applicants)
- **Evaluation**: [[Human Evaluation]] — 3 loan professionals (30 paired reviews); 110 Prolific workers (536 rater-loan pairs); IRB-approved
- **Infrastructure**: Two NVIDIA RTX A6000 GPUs; Qwen3-4B model; 8-bit precision with FP16 mixed-precision training

## Datasets
- **[[HMDA]]** — primary training & evaluation | 2024 subset of the Home Mortgage Disclosure Act Loan Application Register; filtered to `action_taken` ∈ {1 = approved, 3 = denied}; protected-class attributes and post-origination fields dropped; 41 input variables; class-balanced subsets of 30,000 (SFT), 15,000 (GRPO-Step1), and 1,000 (GRPO-Step2) drawn from ~1M+ applications

## Metrics
- **[[F1 Score]]** — primary decision outcome | LEXMA achieves 0.897 (expert) / 0.893 (consumer), vs. GPT-5 0.730/0.771 and XGBoost 0.917
- **[[Accuracy]]** — primary decision outcome | LEXMA achieves 0.845 / 0.825, reported alongside F1 to rule out majority-class inflation
- **[[Flesch-Kincaid Grade Level]]** — RL reward signal & consumer-tone evaluation | Target ≤ 8 for consumer explanations; shifts from 6.866 (raw) → 9.374 (after correctness tuning) → 5.952 (after tone tuning)
- **[[Politeness Density]]** — RL reward signal & consumer-tone evaluation | Capped at 0.25 to discourage formulaic politeness; restored from 0.169 (after correctness tuning) back to 0.223 after tone tuning

## Key Findings

- LEXMA achieves F1 of 0.897/0.893 (expert/consumer), outperforming GPT-5 (0.730/0.771) and raw Qwen (0.723/0.726), approaching XGBoost (0.917)
- Ablation shows each stage contributes: SFT raises F1 from 0.723→0.825, GRPO-Step1 to 0.897, GRPO-Step2 maintains 0.893 while improving tone
- Experts prefer fine-tuned explanations 80% of the time; significant improvements in risk relevance (+1.0), decision appropriateness (+1.7), explainability (+1.2) on 5-point scales
- Consumers prefer fine-tuned explanations 78% of the time; all seven quality dimensions significantly improved (p<0.001), with actionability showing the largest gain (+0.608)
- GRPO-Step2 tone tuning reduces readability grade from 9.374→5.952 and restores politeness density from 0.169→0.223 without degrading decision accuracy
- The dual-adapter architecture (ACC + TONE) successfully separates decision correctness from communication style, enabling audience-specific explanations under a stable decision rule

## Key Figures

![[cheng_etal2025_lexma_framework.png]]
*Figure 2: The LEXMA fine-tuning framework — three stages: reflection-augmented SFT, GRPO-Step1 for decision correctness, GRPO-Step2 for explanation tone.*

![[cheng_etal2025_decision_correctness.png]]
*Figure 4: Decision correctness comparison — LEXMA approaches XGBoost and outperforms GPT-5 and raw Qwen on both F1 and accuracy.*

## Notes
