---
type: entity
entity_type: method
read: false
aliases:
  - "DoRA"
  - "Decomposed Low-Rank Adaptation"
---

# Weight-Decomposed Low-Rank Adaptation

## Description

A parameter-efficient fine-tuning (PEFT) technique that extends [[Low-Rank Adaptation|LoRA]] by decomposing each pre-trained weight matrix into a **magnitude** vector and a **direction** matrix, then applying LoRA-style low-rank updates separately to the direction component while independently scaling magnitude. This decomposition more closely approximates the training dynamics of full-parameter fine-tuning than LoRA — empirically, full fine-tuning shifts magnitudes and directions differently than LoRA does, and DoRA recovers this separation — yielding better adaptation to specialized domains at comparable parameter cost (Liu et al., 2024, arXiv:2402.09353).

## Variants & Tools

- **Standard DoRA**: Magnitude-direction decomposition with LoRA updates on direction; magnitude trained as a separate small vector.
- **Relation to LoRA/QLoRA**: Drop-in replacement with the same rank / α / dropout hyperparameters; QLoRA quantizes the base weights, DoRA re-parameterizes the update — the two are composable in principle.
- **Tools**: Hugging Face PEFT library (recent versions), integrations in common fine-tuning stacks.
- **Key parameters**: Rank r, scaling factor α, target modules, dropout — matched to LoRA for fair comparison.

## Papers in This Wiki

- [[li_etal2026_discharge_summary]] — primary fine-tuning method | DoRA (rank 64, α 16, dropout 0.1) applied to Qwen2-7B, Mistral-7B, and Llama3-8B for Chinese-language discharge summary generation. Outperforms LoRA and QLoRA on BERTScore (Qwen2-7B: 0.866 DoRA vs. 0.851 LoRA vs. 0.829 QLoRA) and Perplexity (1.278 vs. 1.321 vs. 1.64) across all models.

## Methodological Considerations

- **When to prefer over LoRA**: Specialized domains with distinctive terminology (e.g., medicine, law) where finer-grained weight adaptation matters; Li et al. (2026) argue DoRA's independent magnitude training is particularly helpful when the base model's pretraining is weak on the target domain or language.
- **Cost**: Comparable to LoRA in trainable parameters and GPU memory; slight compute overhead from the decomposition step.
- **Evaluation caveat**: Gains reported over LoRA are typically modest (single-digit percent on semantic metrics) but consistent across model families — worth the swap when infrastructure is already LoRA-based.
- **Not a silver bullet**: Does not address omission/hallucination at inference time — Li et al. pair it with an inference-time self-evaluation loop for that.

## Notes

DoRA is beginning to displace LoRA as the default PEFT baseline in 2025–2026 applied LLM papers, particularly in specialized-domain adaptation. Its magnitude-direction decomposition provides a cleaner theoretical story for why it better approximates full fine-tuning, and Li et al.'s cross-model comparison (Qwen2, Mistral, Llama3) is a useful data point that the gains are model-agnostic rather than Qwen-specific.
