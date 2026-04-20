---
type: entity
entity_type: metric
read: false
aliases:
  - "ROUGE-1"
  - "ROUGE-2"
  - "ROUGE-L"
  - "Recall-Oriented Understudy for Gisting Evaluation"
metric_type: "text generation (n-gram recall)"
range: "[0, 1]"
direction: "higher-is-better"
---

# ROUGE

## Definition

**Recall-Oriented Understudy for Gisting Evaluation** — a family of metrics that measure the overlap of n-grams, word sequences, or word pairs between a generated text and one or more reference texts (Lin, 2004). Common variants:

- **ROUGE-N** — n-gram recall. ROUGE-1 and ROUGE-2 use unigrams and bigrams respectively.
- **ROUGE-L** — longest common subsequence (LCS) based F-measure; captures sentence-level structure without requiring contiguous matches.
- **ROUGE-W / ROUGE-S** — weighted LCS and skip-bigram variants.

Formally: ROUGE-N = Σ match_counts / Σ reference_n-gram_counts, i.e., what fraction of reference n-grams appear in the candidate.

## Interpretation

- **Higher is better**, bounded in [0, 1].
- Scores are corpus- and task-dependent. For news summarization, ROUGE-L in the 0.30–0.45 range is typical for strong systems; absolute comparisons across corpora are not meaningful.
- **Captures**: content overlap — does the generation reproduce the key n-grams of the reference?
- **Misses**: paraphrase, semantic equivalence, factual correctness. A fluent paraphrase can score low despite preserving meaning; a factually wrong summary can score high if it uses reference-style phrasing.

## Papers in This Wiki

- [[li_etal2026_discharge_summary]] — primary lexical outcome | Best config (Qwen2-7B + DoRA + Self-Evaluation) reaches ROUGE-L 0.486; self-evaluation improves ROUGE-L by 69.6% over few-shot and 0.4% over CoT baselines. Reported alongside BLEU, BERTScore, and Perplexity to triangulate content overlap, precision, semantics, and fluency.

## Related Metrics

- [[BLEU]] — precision-oriented counterpart; ROUGE is recall-oriented, BLEU is precision-oriented — best reported together.
- [[BERTScore]] — semantic complement; captures paraphrase equivalence that ROUGE misses.

## Notes

ROUGE remains the default lexical-overlap metric for generative tasks despite well-known limitations. In clinical summarization specifically, ROUGE can be misleading because clinicians paraphrase heavily and prefer consistent terminology — Li et al. (2026) observe cases where the AI summary is *more* complete than the human reference yet scores only incrementally higher on ROUGE, motivating the inclusion of BERTScore and human ratings alongside it.
