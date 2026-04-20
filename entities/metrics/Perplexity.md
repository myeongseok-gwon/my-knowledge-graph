---
type: entity
entity_type: metric
read: false
aliases:
  - "PPL"
metric_type: "language model fluency"
range: "[1, ∞)"
direction: "lower-is-better"
---

# Perplexity

## Definition

A likelihood-based measure of how well a probabilistic language model predicts a test sequence. Formally, perplexity is the exponentiated cross-entropy of the model's predicted distribution over the evaluation tokens:

Perplexity = 2^(−Σ_x p(x) log₂ p(x))

or equivalently exp(NLL_mean), where NLL is the mean negative log-likelihood per token. A perplexity of k can be interpreted as the model being "as confused as if it had to uniformly choose among k next tokens." Lower is better.

## Interpretation

- **Lower is better**, unbounded above.
- Perplexity is meaningful only **within a tokenizer/vocabulary/domain** — cross-model or cross-dataset comparisons require identical tokenization and data.
- **Captures**: how well the model's next-token distribution matches the observed text; proxies for fluency and domain fit.
- **Misses**: factual correctness, task success, user utility. Low perplexity ≠ correct output.
- **Typical ranges**: domain-adapted 7B-parameter LLMs on in-domain text reach perplexity 1–3; values above 5 suggest poor domain fit.

## Papers in This Wiki

- [[li_etal2026_discharge_summary]] — fine-tuning diagnostic | Used to compare LoRA, QLoRA, and DoRA across Qwen2-7B, Mistral-7B, and Llama3-8B on the Renmin thyroid HIS corpus. DoRA consistently produces the lowest perplexity — e.g., Qwen2-7B: 1.278 (DoRA) vs. 1.321 (LoRA) vs. 1.64 (QLoRA); Mistral-7B: 1.792 (DoRA) vs. 1.933 (LoRA) vs. 2.434 (QLoRA) — interpreted as evidence DoRA's direction/magnitude decomposition adapts weights more closely to the medical domain.

## Related Metrics

- [[BERTScore]] — semantic complement; perplexity measures intrinsic fluency, BERTScore measures similarity to reference.
- [[ROUGE]] / [[BLEU]] — lexical complements; perplexity is reference-free, ROUGE/BLEU require a reference.

## Notes

Perplexity is most useful as a **fine-tuning diagnostic** and poorly suited for comparing outputs across systems with different tokenizers or training data. Li et al. (2026) use it correctly: within a fixed base model, perplexity compares fine-tuning methods holding tokenizer constant. Using perplexity to directly compare Qwen2-7B vs. Llama3-8B outputs would not be valid because the tokenizers differ — which is why they pair it with BERTScore, ROUGE, BLEU, and human ratings.
