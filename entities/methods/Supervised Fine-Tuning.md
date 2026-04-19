---
type: entity
entity_type: method
read: true
aliases:
  - SFT
  - Fine-Tuning
  - LLM Fine-Tuning
---

# Supervised Fine-Tuning

## Description

A method for adapting a pre-trained Large Language Model to a specific task by updating its weights using labeled training data. Unlike in-context learning, SFT modifies the model itself, allowing it to internalize task-specific patterns. For data-fitting applications, training instances (input features → target values) are formatted as prompt-completion pairs and used to fine-tune the LLM.

## Variants & Tools

- **Full fine-tuning**: Updates all model parameters. Computationally expensive.
- **LoRA (Low-Rank Adaptation)**: Updates low-rank decompositions of weight matrices, dramatically reducing compute and memory requirements (Hu et al., 2021).
- **API-based fine-tuning**: Cloud services (e.g., OpenAI fine-tuning API) handle infrastructure; user provides formatted training data.
- **Tools**: OpenAI Fine-Tuning API (GPT-4o-mini), Hugging Face + PyTorch (open-weight models), cloud compute (e.g., Minnesota Supercomputing Institute).
- **Key parameters**: Number of training instances, learning rate, number of epochs, random seed.

## Papers in This Wiki

- [[liu_etal2025_llm_robustness]] — primary analysis | SFT with 4,000 instances on GPT-4o-mini; achieved near-competitive MAE (0.12) vs. oracle linear regression (0.08), but still exhibited prediction sensitivity up to 24% under format changes
- [[cheng_etal2025_lexma]] — initialization stage | Reflection-augmented SFT on 30,000 HMDA mortgage cases using GPT-5-generated targets; trains Qwen3-4B via [[Low-Rank Adaptation|LoRA]] to establish Reasoning→Explanation→Prediction schema before GRPO stages

## Methodological Considerations

- **Better performance than ICL**: SFT typically achieves lower prediction error than few-shot ICL for data-fitting tasks.
- **Not fully robust**: Despite weight updates, SFT models still exhibit task-irrelevant prediction sensitivity — e.g., 24% sensitivity to data format changes (Liu et al., 2025).
- **Random seed sensitivity**: Different random seeds during fine-tuning (which affect training data order) can alter predictions, constituting another form of task-irrelevant variation.
- **Cost**: Requires compute resources and API fees; not as lightweight as ICL.
- **Data requirements**: Needs substantial labeled data (thousands of instances typical).

## Notes

SFT is increasingly used in IS research for building domain-specific LLM applications. While it improves predictive performance over ICL, Liu et al. (2025) demonstrate that it does not solve the fundamental robustness problem. IS researchers using SFT for analytical tasks should be aware that representational choices in training data formatting can materially affect results.

Cheng et al. (2025) introduce a "reflection-augmented" variant: when the reference model (GPT-5) initially produces an incorrect decision, a reflection pass asks it to diagnose the error and regenerate — this recovers harder cases and avoids biasing the SFT training set toward easy examples. SFT alone raised F1 from 0.723 (raw Qwen) to 0.825, demonstrating substantial gains from structured targets even before reinforcement learning.
