---
type: entity
entity_type: metric
read: true
aliases:
  - FKGL
  - Flesch-Kincaid
  - Readability Grade
metric_type: readability
range: unbounded (typical 0-20)
direction: lower-is-better (plain language)
---

# Flesch-Kincaid Grade Level

## Definition

A ==readability formula== that estimates the U.S. school grade level required to understand a passage of English text:

FKGL = ==0.39 × (words / sentences) + 11.8 × (syllables / words) - 15.59==

The formula depends only on average sentence length and average syllables per word, making it fast, deterministic, and well-suited for use as a reinforcement-learning reward.

## Interpretation

- **Grade 5-6**: Very easy, suitable for broad consumer communication.
- **Grade 7-9**: Plain language — widely used as the target for consumer-facing financial, medical, and regulatory communications.
- **Grade 10-12**: High school level, typical of newspapers and general nonfiction.
- **Grade 13+**: College level, typical of academic and professional writing.

For consumer financial disclosures, grade 8 is a common plain-language benchmark that balances accessibility with information density (Loughran & McDonald, 2014).

## Papers in This Wiki

- [[cheng_etal2025_lexma]] — reward signal & evaluation metric | Used as the readability reward for GRPO-Step2 tone tuning: r_read = 1 if FKGL ≤ 8, else 0. Mean FKGL shifted from 6.866 (raw Qwen) → 9.374 (after GRPO-Step1, an unintended side effect) → 5.952 (after GRPO-Step2), demonstrating that tone tuning successfully restores plain-language readability.

## Related Metrics

- [[Politeness Density]] — complementary style dimension; together form LEXMA's tone-oriented reward

## Notes

FKGL is a rule-based, interpretable, and cheap-to-compute readability proxy, which makes it attractive as an RL reward signal where learned reward models would be expensive or unstable. It has known limitations — it ignores vocabulary difficulty beyond syllable counts and cannot detect jargon or conceptual complexity — but its determinism and speed are valuable when optimizing LLM style at scale. For research contexts requiring deeper readability assessment, consider combining with vocabulary-frequency measures or human ratings.
