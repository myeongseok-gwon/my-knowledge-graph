---
type: source
source_type: paper
title: Is ChatGPT a Boon or a Bane for Learning? Experimental Evidence Across Task Formats and Chatbot Designs
authors:
  - Andy Tao Li
  - De Liu
  - Teng Ye
year: 2026
journal: SSRN Working Paper
doi: 10.17605/osf.io/vz9er
abstract: "As concerns mount over the widespread use of large language model-based chatbots for schoolwork, our understanding remains limited regarding their effects on learning and how to customize LLM chatbots and learning tasks to promote effective learning in the era of generative AI. To address these issues, we conducted randomized field experiments among college students, randomly assigning each participant to one of three tools during a practice session: a Bing-based search engine, a standard ChatGPT chatbot, or a custom ChatGPT chatbot designed using the guided discovery principle through zero-shot prompting. Using subsequent paper-and-pencil exams to measure learning outcomes, we found that students with access to standard ChatGPT scored 4.18% lower than those with access to the search engine, despite ChatGPT being 3.8 times more likely to be used. Interestingly, the standard ChatGPT demonstrated negative effects primarily for selected-response problems, whereas positive effects were observed for constructed-response problems. In contrast, students provided with the guided-discovery ChatGPT scored 9.23% higher on exams and outperformed the standard ChatGPT on both selected-response and constructed-response problems, an outcome attributable to extended practice time, more conversation rounds, and greater critical engagement. Finally, post-survey responses revealed that students overestimated the learning benefits of the standard ChatGPT and relied on it more heavily, despite recognizing the advantages of guided-discovery ChatGPT, highlighting the risk of overreliance on standard LLM chatbots."
theories:
  - Guided Discovery Theory
  - Cognitive Load Theory
constructs:
  - Cognitive Offloading
  - Critical Engagement
  - Perceived Usefulness
methods:
  - Field Experiment
  - Mediation Analysis
  - Fixed Effects Regression
read: true
status: processed
date_added: 2026-04-13
raw_path: raw/papers/ssrn-5533921.pdf
---

# Is ChatGPT a Boon or a Bane for Learning? Experimental Evidence Across Task Formats and Chatbot Designs

**Andy Tao Li, De Liu, Teng Ye (2026).** *SSRN Working Paper.*
DOI: 10.17605/osf.io/vz9er

## Summary

This paper investigates whether access to LLM chatbots helps or hinders student learning through pre-registered, between-subjects field experiments conducted across 12 undergraduate and graduate analytics courses at two Chinese universities during 2024–2025. Students (N=583) were randomly assigned to one of three tools during assisted practice sessions: a ==Bing search engine (control), a standard ChatGPT chatbot (BASE-GPT), or a custom guided-discovery ChatGPT chatbot (GD-GPT)== implemented via zero-shot prompting based on guided discovery theory. Learning was measured through subsequent closed-book, paper-and-pencil exams with problems matched one-to-one to practice tasks.

The results reveal a striking divergence: students with access to BASE-GPT scored 4.18 percentage points lower on exams than the Bing group despite ChatGPT being 3.8 times more likely to be used, demonstrating that standard LLMs can impair learning. However, this negative effect was concentrated on selected-response (multiple-choice) problems, where students could adopt answers without cognitive processing; for constructed-response problems, BASE-GPT actually improved exam performance by 7.82 points. In contrast, ==GD-GPT — which provides hints and conceptual guidance without direct answers — improved exam scores by 9.23 points overall and outperformed both alternatives on both problem types.==

Mechanism analyses using fine-grained behavioral traces show that GD-GPT's advantages stem from three pathways: (1) extended practice time (+49%), with stronger marginal returns on learning; (2) deeper engagement, with 56.5% more follow-up questions and 1.16 more conversation rounds per problem; and (3) greater critical engagement, as measured by lower semantic (BERT) and lexical (ROUGE, BLEU) similarity between student answers and LLM outputs. Mediation analyses confirm all three as significant pathways to improved exam performance. Heterogeneity analyses reveal that GD-GPT reversed the gender gap in LLM adoption — female students were 10.6% less likely to use BASE-GPT but 8.7% more likely to use GD-GPT, and gained 7.38 additional percentage points in exam performance. Students with greater LLM experience and stronger prior knowledge also benefited more from GD-GPT.

Post-survey findings highlight an "==illusion of learning==" — students reported higher germane cognitive load under BASE-GPT despite worse objective performance, and used BASE-GPT more frequently even while rating GD-GPT as more useful. This discrepancy underscores the fundamental challenge that ==students' tool adoption is driven by convenience rather than actual learning effectiveness==.

## Theories

- **[[Guided Discovery Theory]]** — Base model / operationalized. The primary theoretical framework. Guided discovery principles (Bruner 1961; Alfieri et al. 2011) were embedded into the GD-GPT chatbot via zero-shot prompting, instructing the LLM to provide hints, problem decomposition, and background knowledge without direct answers.
- **[[Cognitive Load Theory]]** — Tested. Used to measure cognitive processes via post-survey: intrinsic load, extraneous load, germane load, and cognitive overload (Krieglstein et al. 2023). Both LLMs reduced intrinsic/extraneous load vs. search engines; GD-GPT produced significantly higher germane load than BASE-GPT.

## Constructs

| Construct | Role | Measurement |
|-----------|------|-------------|
| Learning Performance (Exam Score) | DV | Closed-book paper-and-pencil exam score, 100-point scale, problems matched 1:1 with practice |
| [[Cognitive Offloading]] | Theoretical mechanism | Conceptualized as delegation of effortful reasoning to AI; operationalized indirectly through tool use patterns and answer similarity |
| Practice Time | Mediator | Minutes spent per practice problem, logged by web application |
| Depth of Engagement | Mediator | Binary follow-up question indicator + number of conversation rounds |
| [[Critical Engagement]] | Mediator | Dissimilarity between LLM outputs and student answers, measured via BERT semantic similarity, ROUGE, and BLEU scores |
| [[Perceived Usefulness]] | Subjective evaluation | Post-survey measure of extent tool enhanced task performance (Hess et al. 2014), 5-point Likert |
| Germane Cognitive Load | Subjective evaluation | Post-survey, constructive cognitive effort devoted to schema building (Krieglstein et al. 2023) |
| Intrinsic Motivation | Subjective evaluation | Post-survey, inherent willingness and effort to learn (Park et al. 2019; Yi and Davis 2003) |
| IT Self-Efficacy | Control | 3-item scale adapted from Santhanam et al. (2008), 5-point Likert |

## Methods

- **Research Design**: [[Field Experiment]] — Pre-registered, between-subjects randomized field experiment with three conditions (BING, BASE-GPT, GD-GPT)
- **Analysis**: [[Fixed Effects Regression]] with problem fixed effects; [[Mediation Analysis]] using bootstrapping for conditional indirect effects
- **Sample**: N=583 students across two experiments (Exp 1: 296, Exp 2: 282), 7,695 practice problems and 7,831 exam problems completed
- **Context**: 12 undergraduate and graduate analytics courses, two Chinese universities, four academic semesters (Spring 2024–Fall 2025)

## Key Findings

- Students with BASE-GPT access scored **4.18 points lower** on exams than the Bing group (p=0.026), despite BASE-GPT being 3.8x more likely to be used
- Students with GD-GPT access scored **9.23 points higher** on exams than the Bing group (p<0.001) and **13.41 points higher** than BASE-GPT (p<0.001)
- BASE-GPT hurt learning on selected-response problems (−7.72 points, p<0.001) but helped on constructed-response problems (+7.82 points, p=0.005)
- GD-GPT outperformed both alternatives on both problem types
- GD-GPT increased practice time by 49% with stronger marginal returns on exam performance (β=4.305, p<0.001)
- GD-GPT students were 56.5% more likely to ask follow-up questions and engaged in 1.16 more conversation rounds
- GD-GPT reversed the gender gap: female students were 10.6% less likely to use BASE-GPT but 8.7% more likely to use GD-GPT, gaining 7.38 additional exam points
- Students exhibited "illusion of learning" — reported higher germane load under BASE-GPT despite worse objective performance
- Students used BASE-GPT more but rated GD-GPT as more useful, indicating over-reliance driven by convenience

## Key Figures

![[li_etal2026_treatment_effects.png]]
*Figure 1: Effects of LLM chatbots on student performance across conditions and task formats. GD-GPT outperforms both BING and BASE-GPT on exam scores overall and across both selected-response and constructed-response problems.*

![[li_etal2026_mechanisms.png]]
*Figure 2: Tool usage and underlying mechanisms. GD-GPT increases practice time, depth of engagement (conversation rounds), and critical engagement (lower textual similarity with LLM outputs).*

## Notes
