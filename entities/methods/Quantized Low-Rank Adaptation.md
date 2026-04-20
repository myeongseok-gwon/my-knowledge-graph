---
type: entity
entity_type: method
read: false
aliases:
  - "QLoRA"
---

# Quantized Low-Rank Adaptation

## Description

A parameter-efficient fine-tuning technique that combines [[Low-Rank Adaptation|LoRA]] with aggressive quantization of the frozen base model (typically 4-bit NF4 weights plus double quantization), enabling fine-tuning of multi-billion-parameter LLMs on a single consumer or prosumer GPU (Dettmers et al., 2023, arXiv:2305.14314). Base weights are stored in 4-bit, dequantized on the fly for forward/backward passes; only the low-rank LoRA adapters are trained in higher precision. This trades a small quality cost for substantial memory savings.

## Variants & Tools

- **Standard QLoRA**: 4-bit NF4 base + paged optimizers + double quantization + LoRA on attention layers.
- **Tools**: bitsandbytes (quantization), Hugging Face PEFT + Transformers, accelerate.
- **Key parameters**: Rank r, α, dropout, target modules, quantization bit width.

## Papers in This Wiki

- [[li_etal2026_discharge_summary]] — comparison baseline | QLoRA benchmarked against LoRA and DoRA across Qwen2-7B, Mistral-7B, Llama3-8B for Chinese discharge summary generation. Underperformed both alternatives on BERTScore and Perplexity (e.g., Qwen2-7B: BERTScore 0.829 vs. 0.851 LoRA / 0.866 DoRA), consistent with the expected quality cost from 4-bit quantization in a specialized-terminology setting.

## Methodological Considerations

- **When to prefer**: Memory-constrained settings (single GPU, limited VRAM); acceptable when fidelity loss from quantization is small relative to the value of fitting the model in memory.
- **When to avoid**: High-stakes specialized domains where every percent of quality matters — Li et al. (2026) find QLoRA lags LoRA and DoRA consistently on medical text.
- **Composability with DoRA**: Quantization and weight-decomposed adapters are orthogonal in principle; combined QDoRA setups exist but were not benchmarked in Li et al.

## Notes

QLoRA remains the dominant "laptop-scale" PEFT recipe, but Li et al.'s (2026) results reinforce a pattern seen elsewhere: when GPU memory is not the binding constraint (they used A100 40GB), unquantized LoRA or DoRA is the better default. QLoRA's role in the stack is increasingly narrow — democratizing fine-tuning to smaller labs rather than being a production SOTA choice.
