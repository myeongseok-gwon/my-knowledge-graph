---
type: entity
entity_type: metric
read: false
aliases:
  - "BERT Embedding Similarity"
metric_type: "text generation (semantic similarity)"
range: "[−1, 1] (typically ~[0.7, 1] in practice)"
direction: "higher-is-better"
---

# BERTScore

## Definition

A neural evaluation metric that measures the semantic similarity between a generated text and a reference by computing **cosine similarity between token embeddings** from a pre-trained BERT-style model, then aggregating via greedy token-level matching to produce precision, recall, and F1 (Zhang et al., 2020, ICLR). Unlike BLEU/ROUGE, BERTScore rewards paraphrase and semantic equivalence, and penalizes semantic drift even when surface words match.

Let x = (x_1, …, x_k) and x̂ = (x̂_1, …, x̂_m) be reference and candidate tokens with contextual embeddings. Then BERTScore-F1 combines:

- **Precision**: average, over candidate tokens, of max cosine similarity to reference tokens.
- **Recall**: average, over reference tokens, of max cosine similarity to candidate tokens.

## Interpretation

- **Higher is better**; practical range in published work is typically ~0.7 to ~0.95 for English summarization, narrower in absolute terms than ROUGE/BLEU.
- **Captures**: semantic equivalence and paraphrase; correlates better with human judgment than surface-level metrics on most tasks.
- **Misses**: factual correctness (a semantically similar but wrong claim still scores high), coverage of all source points, discourse coherence.
- **Backbone-sensitive**: Scores depend on which BERT-family model is used — report the backbone for reproducibility.

## Papers in This Wiki

- [[li_etal2026_discharge_summary]] — primary semantic outcome | Best config reaches BERTScore 0.941 (Qwen2-7B + DoRA + Self-Evaluation). DoRA lifts BERTScore over LoRA / QLoRA across all three base models; self-evaluation adds further +6.9% vs. few-shot and +4.1% vs. CoT. Reported as the most important automatic metric given that discharge summaries legitimately paraphrase reference style.

## Related Metrics

- [[ROUGE]] / [[BLEU]] — lexical complements; BERTScore catches paraphrase equivalence these miss.
- [[Perplexity]] — fluency complement; BERTScore judges similarity to reference, perplexity judges model-internal likelihood.

## Notes

BERTScore is the strongest single automatic metric for summarization quality in 2024–2026 applied NLP papers, but absolute BERTScore comparisons are meaningless without specifying the backbone model and tokenizer. Li et al. (2026) treat it as the headline quantitative metric and use perplexity for fine-tuning diagnostics and ROUGE/BLEU for lexical coverage. Its correlation with clinician ratings (accuracy, completeness) is higher than ROUGE/BLEU but still imperfect — the paper observes ~6% minor factual inconsistency that the metrics do not surface, a known failure mode.
