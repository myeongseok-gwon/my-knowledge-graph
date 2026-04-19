---
read: false
type: entity
entity_type: method
aliases:
  - "LDA"
  - "Topic Modeling"
---

# Latent Dirichlet Allocation

## Description

Latent Dirichlet Allocation (LDA) is an ==unsupervised generative probabilistic model for discovering latent topics== in a collection of documents. Each document is modeled as a mixture of topics, and each topic is a distribution over words. LDA infers the topic structure from observed ==word co-occurrence patterns==, enabling researchers to characterize the thematic content of text data without predefined categories.

## Variants & Tools

- **Standard LDA**: Dirichlet priors on document-topic and topic-word distributions
- **Structural Topic Model (STM)**: Incorporates document-level covariates into topic proportions
- **Dynamic Topic Models**: Allow topic distributions to evolve over time
- **Software**: gensim (Python), topicmodels/stm (R), MALLET (Java)
- **Key hyperparameters**: number of topics (K), Dirichlet priors (alpha, beta)

## Papers in This Wiki

- [[chakraborty_etal2025_persuasion_ai]] — content feature extraction: LDA applied to seller speech transcripts to identify topic mix (e.g., business/customer needs vs. product features); topic proportions serve as content features in the Random Forest model; more time on customer-needs topics positively predicts sales ability

## Methodological Considerations

- Number of topics (K) must be specified a priori; selection methods include perplexity, coherence scores, and domain expertise
- Results can be sensitive to preprocessing (stopword removal, stemming, minimum document frequency)
- Topic labels are assigned post-hoc by the researcher based on top words—inherently subjective
- Bag-of-words assumption ignores word order; newer neural topic models (e.g., BERTopic) address this
- Well-suited for exploratory analysis of large text corpora; interpretability is a key advantage over dense embeddings

## Notes
