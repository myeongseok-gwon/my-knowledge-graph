---
read: true
type: entity
entity_type: theory
aliases:
  - CLT
key_authors:
  - John Sweller
origin_year: 1988
---

# Cognitive Load Theory

## Description

Cognitive Load Theory (CLT) proposes that learning is constrained by the limited ==capacity of working memory==. Developed by John Sweller, the theory distinguishes ==three types of cognitive load: intrinsic (determined by the complexity of the material and the learner's prior knowledge), extraneous (caused by poorly designed instruction), and germane (the effortful processing that contributes to schema construction and learning).== Effective instruction minimizes extraneous load and optimizes the balance between intrinsic and germane load. The theory predicts that novice learners face higher intrinsic load than experts because they lack the schemas to chunk information efficiently.

In IS research, CLT is relevant for understanding user interactions with information systems, interface design, decision support systems, and educational technologies. It explains why the same technology can have different effects on users with different levels of expertise — a phenomenon known as the "expertise reversal effect."

## Core Constructs

- Intrinsic Cognitive Load — complexity inherent in the learning material, moderated by learner expertise
- Extraneous Cognitive Load — load imposed by instructional design rather than content
- Germane Cognitive Load — load devoted to schema construction and automation

## Papers in This Wiki

- [[bapna_etal2025_agentic_ai_analytics]] — uses CLT to explain why lower-performing students struggle with AI tools (higher intrinsic load from parsing AI responses) while higher-performing students can leverage AI as a cognitive amplifier (lower intrinsic load due to well-organized schemas)
- [[li_etal2026_chatgpt_learning]] — tested via post-survey measures of intrinsic, extraneous, germane load, and cognitive overload (Krieglstein et al. 2023). Both LLMs reduced intrinsic/extraneous load vs. search engines. GD-GPT produced significantly higher germane load than BASE-GPT (0.316, p=0.004), consistent with deeper learning. BASE-GPT's high reported germane load despite poor exam performance revealed an "illusion of learning."

## Related Theories

- [[Self-Regulated Learning Theory]] — SRL operates within CLT's resource constraints; effective self-regulation requires sufficient cognitive capacity
- [[Zone of Proximal Development]] — both theories address the interaction between learner capability and instructional support
- [[Guided Discovery Theory]] — guided discovery reduces extraneous load while increasing germane load, aligning with CLT's prescription for effective instruction

## IS Tradition

CLT has been widely applied in IS research on system design, user interface complexity, information overload, and technology-mediated learning. It is a foundational theory in human-computer interaction research and increasingly relevant in studies of AI-assisted work, where the question is whether AI tools reduce or increase the cognitive demands on users.

## Notes

Bapna et al. (2025) use CLT to explain a key paradox: lower-performing students could benefit most from AI scaffolding but face the highest cognitive barrier to engaging with it productively. Parsing AI responses requires working memory resources that novices must devote to basic comprehension, leaving less capacity for the germane processing that produces learning.

Li et al. (2026) add an important nuance: self-reported germane load may not reliably indicate actual learning when LLMs are involved. Students reported high germane load under standard ChatGPT despite worse exam performance, suggesting an "illusion of learning" where the fluency of AI-generated responses creates a false sense of deep processing. This challenges the use of subjective cognitive load measures as proxies for learning effectiveness in AI-mediated contexts.
