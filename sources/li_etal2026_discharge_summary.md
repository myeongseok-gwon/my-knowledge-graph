---
type: source
source_type: paper
title: Accurate discharge summary generation using fine tuned large language models with self evaluation
authors:
  - Wenbin Li
  - Hui Feng
  - Chao Hu
  - Minpeng Xu
  - Longlong Cheng
year: 2026
journal: Scientific Reports
doi: 10.1038/s41598-026-35552-z
abstract: Discharge summaries are critical for patient care continuity, clinical decision-making, and legal documentation, yet their creation is labor-intensive. This study introduces a novel framework to automate discharge summary generation using advanced NLP techniques. The framework combines the Decomposed Low-Rank Adaptation (DoRA) fine-tuning method with a novel self-evaluation mechanism to enhance LLMs for medical text generation. DoRA efficiently adapts pre-trained LLMs to the specialized medical domain, demonstrating superior performance over traditional methods such as LoRA and QLoRA, with enhancements in BERTScore and reductions in Perplexity across all evaluated models. The self-evaluation mechanism, inspired by cognitive psychology, iteratively re-feeds generated summaries together with segmented clinical data into the model, allowing it to systematically detect and correct omissions. Self-evaluation improves BERTScores by 6.9% and 4.1% and increases ROUGE-L by 69.6% and 0.4% relative to few-shot and CoT baselines, respectively.
theories:
  - Dual Process Theory
constructs: []
methods:
  - Weight-Decomposed Low-Rank Adaptation
  - Low-Rank Adaptation
  - Quantized Low-Rank Adaptation
  - Few-Shot Prompting
  - Chain-of-Thought Prompting
  - Iterative Self-Evaluation
  - Human Evaluation
datasets:
  - Renmin Thyroid HIS Dataset
metrics:
  - ROUGE
  - BLEU
  - BERTScore
  - Perplexity
  - Accuracy
  - Completeness
  - Utility
read: false
status: processed
date_added: 2026-04-20
raw_path: raw/papers/41598_2026_Article_35552.pdf
---

# Accurate Discharge Summary Generation Using Fine Tuned Large Language Models with Self Evaluation

**Wenbin Li, Hui Feng, Chao Hu, Minpeng Xu, Longlong Cheng (2026).** *Scientific Reports.*
DOI: 10.1038/s41598-026-35552-z

## Summary

This paper presents an end-to-end pipeline for ==automating discharge summary generation== from unstructured Hospital Information System (HIS) data, addressing the clinical burden of manually integrating diverse records (lab results, pathology reports, nursing notes, physician orders) under time pressure. The authors combine two orthogonal enhancements: ==(1) Weight-Decomposed Low-Rank Adaptation (DoRA)== for parameter-efficient fine-tuning that better approximates full-parameter fine-tuning by decomposing weights into direction and magnitude components, and ==(2) a novel iterative self-evaluation mechanism== that, inspired by Kahneman's System 1 / System 2 dual-process framework, re-feeds generated summaries together with segmented HIS data into the model to systematically detect and repair omissions before finalization.

The framework is validated on a retrospective dataset of ==6,214 hospitalization episodes from the Thyroid Surgery Department at Renmin Hospital of Wuhan University== (2018–2022), using a 70/15/15 train/validation/test split. Three base models (Qwen2-7B, Mistral-7B, Llama3-8B) are compared across three fine-tuning methods (LoRA, QLoRA, DoRA) and three inference strategies (few-shot, CoT, self-evaluation). ==DoRA consistently outperforms LoRA and QLoRA== on BERTScore and Perplexity across all models; ==self-evaluation consistently outperforms few-shot and CoT== on ROUGE, BLEU, BERTScore, and all human-rated dimensions. The best configuration (Qwen2-7B + DoRA + Self-Evaluation) reaches ==ROUGE-L 0.486, BERTScore 0.941, human accuracy 4.8, and completeness 4.9== on a 1–5 scale.

A convergence analysis shows the self-evaluation loop saturates within ~3 iterations (empirical diminishing returns), with first-iteration BERTScore jumping from 0.893→0.923 and completeness from 4.2→4.6. ==End-to-end generation averages 83.24 ± 8.47 s per summary on an A100==, versus 30–50 min of manual drafting; ==approximately 6% of AI summaries contained at least one minor factual inconsistency and none contained critical clinical misinformation==. A human evaluation by 6 raters (3 licensed physicians, 3 medical researchers) with Fleiss' κ of 0.78–0.83 finds AI summaries competitive with human-written references (e.g., accuracy 4.5±0.19 vs. 4.8±0.11).

The authors position the work as a proof-of-concept that fine-tuning and inference-time self-correction are ==synergistic rather than competing== components of a medical text-generation pipeline, with fine-tuning building a stronger knowledge foundation and self-evaluation mitigating omission- and hallucination-related issues through closed-loop refinement.

## Theories

- **[[Dual Process Theory]]** — Role: conceptual motivation for the self-evaluation mechanism. The authors invoke Kahneman's System 1 (fast, intuitive) versus System 2 (deliberate, analytical) distinction to argue that an LLM's initial draft summary resembles System 1 output and benefits from a System 2-style deliberate review pass — operationalized as the iterative self-evaluation loop.

## Constructs

This paper does not test hypotheses involving latent constructs in the IS survey/experimental sense. Its dependent variables are text-quality metrics (see Metrics below) and human-rated quality dimensions (Accuracy, Completeness, Relevance & Clarity, Consistency, Utility) treated as evaluation criteria rather than theoretical constructs.

## Methods

- **Research Design**: Design science — computational artifact (fine-tuning + inference pipeline) with retrospective benchmark evaluation on real clinical data; supplemented by qualitative human evaluation.
- **Analysis**: [[Weight-Decomposed Low-Rank Adaptation]] (DoRA) as primary fine-tuning method; compared against [[Low-Rank Adaptation]] and [[Quantized Low-Rank Adaptation]]; [[Iterative Self-Evaluation]] at inference time; compared against [[Few-Shot Prompting]] and [[Chain-of-Thought Prompting]] baselines.
- **Sample**: 6,214 hospitalization episodes from the Thyroid Surgery Department, Renmin Hospital of Wuhan University (2018-01-01 to 2022-12-31). 70/15/15 split → 4,349 train / 932 val / 933 test. Input sequences 636–2357 tokens.
- **Context**: Chinese-language medical records; thyroid and breast surgery cases in a single tertiary hospital.
- **Base models**: Qwen2-7B (best performer), Mistral-7B, Llama3-8B.
- **Hyperparameters**: LoRA/DoRA rank 64, α 16, dropout 0.1, 5 epochs, batch 64, warmup 5%, weight decay 0.05, AdamW lr 2e-5.
- **Infrastructure**: NVIDIA A100 40GB GPUs on isolated hospital intranet cluster (compliance with WDRY2024-K038 ethics protocol).
- **Evaluation**: [[Human Evaluation]] — 6 raters (3 licensed physicians, 3 medical researchers); 1–5 Likert; partially overlapping assignment; Fleiss' κ 0.78–0.83.

## Datasets

- **[[Renmin Thyroid HIS Dataset]]** — Role: primary training/validation/test corpus | 6,214 patients × one complete hospital stay each (2–28 days); unstructured records from 10+ HIS tables (Doctor's Advice, Clinical Lab, Nursing, Physical Signs, Blood Glucose, Inspection, Diagnosis, Pathology, Progress Notes); deduplicated via MinHash, privacy-filtered via regex, and normalized; access restricted, de-identified, ethics-approved (WDRY2024-K038).

## Metrics

- **[[ROUGE]]** — Role: primary lexical-overlap outcome | Best model achieves ROUGE-L 0.486 (Qwen2-7B + DoRA + Self-Evaluation); self-evaluation improves ROUGE-L by 69.6% over few-shot baseline.
- **[[BLEU]]** — Role: secondary precision-based outcome | 0.24 for Qwen2-7B + self-evaluation, up from 0.15 (few-shot) and 0.20 (CoT).
- **[[BERTScore]]** — Role: semantic-similarity outcome | 0.941 for the best combined configuration; self-evaluation improves BERTScore by 6.9% over few-shot and 4.1% over CoT.
- **[[Perplexity]]** — Role: fluency / model-fit outcome | DoRA yields lower perplexity across models (e.g., Qwen2-7B: 1.278 DoRA vs. 1.321 LoRA vs. 1.64 QLoRA).
- **[[Accuracy]]** — Role: human-rated quality dimension (1–5) | 4.8 for best model vs. 4.8 human reference.
- **[[Completeness]]** — Role: human-rated quality dimension (1–5), primary target of the self-evaluation mechanism | 4.9 for best model vs. 4.9 human reference.
- **[[Utility]]** — Role: human-rated practical usefulness (1–5) | 4.5 for best model vs. 4.8 human reference.

## Key Findings

- DoRA outperforms LoRA and QLoRA on BERTScore and Perplexity across all three base models — pattern is robust across Qwen2-7B, Mistral-7B, and Llama3-8B.
- Self-evaluation outperforms few-shot and Chain-of-Thought on every metric and every model — BERTScore +6.9% / +4.1%, ROUGE-L +69.6% / +0.4% relative to few-shot / CoT respectively.
- Fine-tuning and self-evaluation provide additive, non-redundant gains: best result (Qwen2-7B + DoRA + Self-Eval) beats either alone on ROUGE-L (0.486 vs. 0.451) and BERTScore (0.941 vs. 0.923).
- Self-evaluation loop converges within ~3 iterations: BERTScore 0.893→0.923 after iteration 1, marginal gains thereafter.
- Generation time 83.24 ± 8.47 s per summary (A100), versus 30–50 min manual; ~3.3× overhead from self-evaluation is small against manual baseline.
- Qualitative evaluation (Fleiss' κ 0.78–0.83) shows AI summaries approach human-written quality on accuracy (4.5 vs. 4.8), completeness (4.6 vs. 4.9), and utility (4.4 vs. 4.8).
- ~6% of generated summaries contained minor factual inconsistency; no critical clinical misinformation was detected — human-in-the-loop still recommended.
- Qwen2-7B outperforms Mistral-7B and Llama3-8B on this Chinese-language corpus, consistent with its stronger Chinese pre-training.

## Key Figures

![[li_etal2026_his_workflow.png]]
*Figure 1: Workflow for processing unstructured HIS data into structured discharge summaries — integration, deduplication (MinHash), privacy filtering (regex), normalization.*

![[li_etal2026_self_evaluation.png]]
*Figure 2: Schematic of the iterative self-evaluation mechanism — LLM re-ingests its own draft alongside segmented HIS entities/events to detect and correct omissions until a completion criterion is met or 3 iterations are reached.*

## Notes
