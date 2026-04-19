---
type: entity
entity_type: construct
read: true
aliases:
  - Epistemic Independence
related_theories:
  - Guided Discovery Theory
---

# Critical Engagement

## Definition

Critical engagement in LLM-supported learning refers to the ==cognitive effort learners devote to scrutinizing, evaluating, and selectively incorporating AI-generated outputs rather than accepting them at face value.== It reflects the degree to which learners exercise epistemic independence — adapting, synthesizing, and going beyond the information provided by the AI system to construct their own understanding (Li et al. 2026).

## Measurement

Li et al. (2026) operationalize critical engagement as the ==dissimilarity between LLM outputs and student-submitted answers==, using three complementary measures:
- **BERT Semantic Similarity**: Sentence-BERT embeddings quantify meaning overlap (lower = more critical engagement)
- **ROUGE Score**: Recall-oriented measure of how much LLM output appears in student answers (lower = more selective incorporation)
- **BLEU Score**: Precision-oriented measure of n-gram overlap in student answers (lower = more original wording)

==Students using GD-GPT showed significantly lower scores on all three measures (BERT: −0.125, ROUGE: −0.220, BLEU: −0.283; all p<0.001), indicating greater critical engagement.==

## Papers in This Wiki

- [[li_etal2026_chatgpt_learning]] — Mediator. Critical engagement mediated the positive effect of guided-discovery LLM design on exam performance. Students using GD-GPT selectively rejected more LLM suggestions and incorporated more original ideas.

## Related Constructs

- [[Cognitive Offloading]] — Inverse relationship; critical engagement is the antithesis of cognitive offloading
- [[Self-Efficacy]] — May enable critical engagement by giving learners confidence to evaluate and reject AI outputs

## Notes

Critical engagement is a novel construct in the technology-mediated learning literature, enabled by the fine-grained behavioral trace data available from human-LLM interactions. Unlike self-reported measures of critical thinking (e.g., Saadé et al. 2012), this behavioral operationalization captures actual divergence from AI outputs, providing a more objective measure of how learners process and transform AI-generated information.
