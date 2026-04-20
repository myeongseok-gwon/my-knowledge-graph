---
type: entity
entity_type: metric
read: false
aliases:
  - "Bilingual Evaluation Understudy"
metric_type: "text generation (n-gram precision)"
range: "[0, 1]"
direction: "higher-is-better"
---

# BLEU

## Definition

**Bilingual Evaluation Understudy** — a precision-oriented metric for evaluating machine-generated text against one or more reference texts (Papineni et al., 2002). Computes clipped n-gram precision (up to N=4 typically) and multiplies by a brevity penalty to discourage overly short outputs:

BLEU = BP · exp(Σ_{n=1..N} w_n · log p_n)

where p_n is modified n-gram precision and BP = min(1, exp(1 − r/c)) penalizes candidate lengths c below reference length r.

## Interpretation

- **Higher is better**, bounded in [0, 1] (often reported in percent, 0–100).
- Corpus- and task-dependent. Machine translation BLEU of 0.30+ is considered strong for many language pairs; summarization BLEU is typically lower because of wider legitimate phrasing variation.
- **Captures**: precision of n-gram matches with reference — are the generated phrases also in the reference?
- **Misses**: recall, semantic equivalence, factual correctness, discourse structure.

## Papers in This Wiki

- [[li_etal2026_discharge_summary]] — secondary text-quality outcome | For Qwen2-7B, BLEU rises from 0.15 (few-shot) to 0.20 (CoT) to 0.24 (self-evaluation). Reported alongside ROUGE, BERTScore, and Perplexity.

## Related Metrics

- [[ROUGE]] — recall-oriented complement; typically reported together with BLEU.
- [[BERTScore]] — semantic alternative; less sensitive to legitimate paraphrase.

## Notes

BLEU originated in machine translation and remains the most-cited generation metric, but it is widely known to under-reward paraphrase and to be sensitive to tokenization. In medical summarization its role is largely confirmatory — a system that improves on BLEU, ROUGE, *and* BERTScore simultaneously (as Li et al.'s self-evaluation does) is a stronger signal than improvement on any single metric, because the three have different failure modes.
