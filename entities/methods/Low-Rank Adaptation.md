---
type: entity
entity_type: method
read: false
aliases:
  - "LoRA"
  - "PEFT"
  - "Parameter-Efficient Fine-Tuning"
---

# Low-Rank Adaptation

## Description

A parameter-efficient fine-tuning (PEFT) technique that freezes all pre-trained model weights and injects trainable low-rank decomposition matrices into selected layers. Instead of updating the full weight matrix W, LoRA learns two small matrices A and B such that the update ΔW = BA has much lower rank than the original. This dramatically reduces the number of trainable parameters, memory requirements, and compute costs while achieving performance comparable to full fine-tuning (Hu et al., 2022).

## Variants & Tools

- **Standard LoRA**: Single adapter applied to attention projections (query, key, value, output).
- **Multi-adapter LoRA**: Multiple independent LoRA adapters targeting different layer types or serving different objectives. In LEXMA, ACC adapter targets attention projections + gating, TONE adapter targets MLP up/down projections.
- **QLoRA**: Combines LoRA with quantized base weights (e.g., 4-bit or 8-bit) for further memory savings.
- **Tools**: Hugging Face PEFT library, bitsandbytes (quantization).
- **Key parameters**: Rank r, scaling factor α, target modules, dropout rate.

## Papers in This Wiki

- [[cheng_etal2025_lexma]] — infrastructure method | LoRA used for all fine-tuning stages; ACC adapter on attention projections + gating, TONE adapter on MLP layers; Qwen3-4B loaded in 8-bit with FP16 training on 2× NVIDIA RTX A6000 GPUs
- [[liu_etal2025_llm_robustness]] — mentioned as a variant of supervised fine-tuning in the broader LLM fine-tuning landscape
- [[li_etal2026_discharge_summary]] — comparison baseline | LoRA (rank 64, α 16) benchmarked against [[Quantized Low-Rank Adaptation|QLoRA]] and [[Weight-Decomposed Low-Rank Adaptation|DoRA]] on Chinese medical discharge summary generation across Qwen2-7B, Mistral-7B, and Llama3-8B. LoRA outperforms QLoRA on BERTScore / Perplexity but trails DoRA across all three base models

## Methodological Considerations

- **Memory efficiency**: Enables fine-tuning of multi-billion parameter models on consumer GPUs.
- **Modularity**: Multiple LoRA adapters can be trained, combined, or swapped independently — critical for multi-objective systems like LEXMA where correctness and tone are separately optimized.
- **Frozen base**: Preserving the pre-trained weights maintains general capabilities while adapting to specific tasks.
- **Layer selection matters**: Which layers receive adapters affects what the model learns — attention projections for decision logic, MLP layers for style/tone.

## Notes

LoRA is becoming standard infrastructure for IS researchers working with LLMs. Its modularity is particularly valuable for multi-stakeholder systems: Cheng et al. (2025) demonstrate that by placing different adapters on different layer types, a single base model can serve expert and consumer audiences with stable decisions but different communication styles.
