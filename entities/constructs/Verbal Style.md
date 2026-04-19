---
read: false
type: entity
entity_type: construct
aliases:
  - "Communication Style"
  - "Verbal Communication Style"
related_theories:
  - "Elaboration Likelihood Model"
  - "Adaptive Selling Theory"
---

# Verbal Style

## Definition

Verbal Style encompasses the manner in which a speaker communicates, independent of the content being conveyed. It includes dimensions such as confidence, collaborativeness, politeness, analytical tone, optimism, caution, competitiveness, and language complexity. In persuasion contexts, verbal style operates as a peripheral cue that influences how the audience perceives the speaker's credibility, likability, and competence.

## Measurement

In Chakraborty et al. (2025), eight verbal style dimensions are measured using LLM-based sentence embeddings. For each style (e.g., "confidence"), GPT-4 generates exemplar sentences that were rated by Prolific crowdworkers to validate they represent the intended style. Each candidate utterance is then embedded using OpenAI's text-embedding-ada-002, and cosine similarity to the style exemplars produces a continuous score. Language complexity is separately measured via Flesch-Kincaid readability, Type-Token Ratio, and proportion of long words.

## Papers in This Wiki

- [[chakraborty_etal2025_persuasion_ai]] — IV | Eight LLM-embedding-based style dimensions plus readability metrics; collaborativeness is a strong positive predictor; politeness has a nonlinear effect (excessive politeness hurts); more important for women per SHAP gender analysis

## Related Constructs

- [[Linguistic Style Matching]] — captures convergence rather than absolute style
- [[Active Listening]] — a specific behavioral style dimension
- [[Latent Sales Ability]] — predicted by verbal style features

## Notes
