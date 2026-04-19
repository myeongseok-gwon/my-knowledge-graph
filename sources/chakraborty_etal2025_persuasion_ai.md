---
type: source
source_type: paper
title: Can AI and AI-Hybrids Detect Persuasion Skills? Salesforce Hiring with Conversational Video Interviews
authors:
  - Ishita Chakraborty
  - Khai Chiong
  - Howard Dover
  - K. Sudhir
year: 2025
journal: Marketing Science
doi: 10.1287/mksc.2023.0149
abstract: We develop an AI and AI-human-based model for salesforce hiring using recordings of conversational video interviews that involve two-sided, back-and-forth interactions with messages conveyed through multiple modalities (text, voice, and body language). We derive objective, theory-backed measures of sales performance from these modalities, leveraging recent advances in body language analysis, conversational analysis, and large language models (LLMs). These measures serve as explanatory variables in our AI model. Our key contribution to the broader research on persuasion and influence is that we show how to use conversational videos to capture features related to (i) two-way conversational interactivity; (ii) real-time adaptation; and (iii) human body language, with minimal measurement error relative to extant survey-based approaches that suffer from recall biases. We use rubric-based scores by panels of sales professionals (correlated with hiring decisions) to isolate a candidate's 'latent sales ability' and use these as outcome variables to be predicted by the AI model. The AI model achieves reasonable predictive accuracy, yet incorporating human judgments into an AI-human hybrid model enhances its effectiveness—improving workforce quality by 67% over random selection.
theories:
  - Elaboration Likelihood Model
  - Adaptive Selling Theory
  - Linguistic Style Matching Theory
constructs:
  - Latent Sales Ability
  - Conversational Interactivity
  - Active Listening
  - Linguistic Style Matching
  - Verbal Style
  - Body Language
  - Information Density
methods:
  - Random Forest
  - SHAP
  - Fixed Effects Regression
  - Bayesian Model Averaging
  - Latent Dirichlet Allocation
read: true
status: processed
date_added: 2026-04-09
raw_path: raw/papers/novel_concise_chakraborty-et-al-2024-can-ai-and-ai-hybrids-detect-persuasion-skills-salesforce-hiring-with-conversational-video.pdf
---

# Can AI and AI-Hybrids Detect Persuasion Skills? Salesforce Hiring with Conversational Video Interviews

**Ishita Chakraborty, Khai Chiong, Howard Dover, K. Sudhir (2025).** *Marketing Science.*
DOI: 10.1287/mksc.2023.0149

## Summary

This paper develops an AI and AI-human hybrid system for entry-level salesforce hiring that analyzes recordings of conversational video interviews—15-minute structured B2B sales role-plays following the National Collegiate Sales Competition (NCSC) format. Unlike prior work on automated interview assessment, which focused on monologue-style interviews or single modalities, this paper addresses genuinely two-sided, multi-turn conversations across three modalities: ==text (transcripts), audio (vocal features), and video (body language via OpenPose)==. The AI model extracts theory-driven, legally explainable features from each modality and uses them to predict a candidate's latent sales ability as scored by panels of industry judges using a standardized rubric.

The feature engineering is a central contribution. Content features (topic mix via LDA, information density) capture what is said. ==Verbal style features (confidence, collaborativeness, politeness, analytical tone)== are operationalized using LLM-based sentence embeddings—cosine similarity between a candidate's speech and GPT-4-generated exemplar sentences rated by crowdworkers. Interactivity features capture the conversational dynamics unique to two-sided exchanges: buyer-to-seller share of voice, number of turns, active listening (scored by GPT-3.5 via few-shot prompting), and unconscious linguistic style matching. Body language features (hand gesture rate, head movement, torso angle, distance between hands) are derived from OpenPose keypoints normalized to body proportions. These theory-grounded features ensure legal explainability—a critical requirement since AI hiring is classified as "high-risk" in the EU and several U.S. jurisdictions.

The AI model (Random Forest, selected over SVM and XGBoost via cross-validation) achieves an AUC of 73.9% for selecting candidates above the 75th percentile, improving workforce quality by 40% over random selection. A key finding is that incorporating ==even a single human evaluator's score into a Bayesian AI-human hybrid raises== the AUC to 82.5% and workforce quality improvement to 67%. The Bayesian weighting scheme assigns more weight to AI when AI confidence is high and more weight to humans when AI uncertainty is high, using Jackknife-after-Bootstrap inference for AI uncertainty and cross-judge variance for human uncertainty. Cost-effectiveness analysis reveals that a sequential hybrid—AI screens out the bottom 50% first, one human evaluates the remainder on only the first two interview stages (~7 minutes)—achieves optimal cost per additional good hire of $505.

SHAP analysis reveals that content and interactivity features have the highest predictive impact, followed by verbal style; nonverbal body language adds significant incremental value. Moderate hand gesture rate, active listening, linguistic style matching, collaborativeness, and balanced buyer-seller share of voice are the strongest positive predictors of latent sales ability. This paper provides the first direct measurement evidence for constructs like adaptive selling and style matching that prior survey-based studies could only approximate with recall-biased instruments.

## Theories

- **[[Elaboration Likelihood Model]]** — Role: background motivation. The paper grounds its multimodal feature set in the persuasion literature broadly, drawing on Aristotle's logos/pathos/ethos framework and the accumulated literature on central and peripheral routes to persuasion.
- **[[Adaptive Selling Theory]]** — Role: tested. Real-time adaptation to the buyer—operationalized through active listening, linguistic style matching, and share of voice—is directly measured and confirmed as a positive predictor of sales ability.
- **[[Linguistic Style Matching Theory]]** — Role: tested. Unconscious linguistic style matching between seller and buyer is operationalized following Ireland and Pennebaker (2010) using function-word category conditional probabilities and confirmed as a predictor of latent sales performance.

## Constructs

| Construct                        | Role | Measurement                                                                                                                                                                                                                            |
| -------------------------------- | ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [[Latent Sales Ability]]         | DV   | Fixed-effects OLS regression on NCSC rubric scores (25 items, 5-point scale mapped to 6–10) from 9 judges, controlling for judge and interviewer fixed effects; correlated 0.78 with hiring recommendations                            |
| [[Conversational Interactivity]] | IV   | Turns (conversation switches), buyer-to-seller share of voice (ratio of speaking times), max monologue length; extracted from time-stamped transcripts                                                                                 |
| [[Active Listening]]             | IV   | GPT-3.5-turbo few-shot prompting score on 6–10 scale; validated against judges' verbal communication ratings (r = 0.31, p ≤ 0.01)                                                                                                      |
| [[Linguistic Style Matching]]    | IV   | Conditional probability of candidate using function-word categories (auxiliary verbs, pronouns, conjunctions) following interviewer usage vs. unconditional baseline; following Ireland & Pennebaker (2010)                            |
| [[Verbal Style]]                 | IV   | Eight styles (confidence, analytical, collaborative, optimism, caution, competitiveness, politeness, language complexity); cosine similarity of OpenAI embeddings to GPT-4-generated exemplar sentences rated by Prolific crowdworkers |
| [[Body Language]]                | IV   | Hand gesture rate, head movement rate, distance between hands, torso angle; derived from OpenPose keypoints normalized by body proportions                                                                                             |
| [[Information Density]]          | IV   | Word count of seller's speech in a fixed 15-minute interview; proxy for content volume delivered                                                                                                                                       |

## Methods

- **Research Design**: Field study using archival video data from a structured sales interview competition (NCSC format)
- **Analysis**: [[Random Forest]] (primary ML model, selected over SVM and XGBoost); [[Fixed Effects Regression]] (OLS with judge and interviewer FEs for latent ability estimation); [[SHAP]] for feature importance; [[Bayesian Model Averaging]] for AI-human hybrid weighting; [[Latent Dirichlet Allocation]] for topic modeling; 4-fold cross-validation with candidate-level splits
- **Sample**: N = 195 video interviews; 96 female, 99 male interviewees; interviewers from 162 B2B firms; 9 judges per interview (291 total judges, 1,752 evaluations)
- **Context**: Entry-level B2B salesforce hiring, large U.S. research university, 15-minute structured role-play selling CRM SaaS product

## Key Findings

- AI model (Random Forest) achieves AUC 73.9% for top-25% candidate selection; accuracy 72.2%; precision/recall 47.9%
- AI improves workforce quality by 40% over random selection
- AI + 1 human hybrid: AUC 82.5%, workforce quality improvement 67%; adding a second human raises gain to 72% with diminishing returns
- Cost per additional good hire: $840 (AI + 1 human, full interview) → $648 (task-based hybrid, first two stages only) → $505 (sequential hybrid, AI screens bottom 50% first)
- SHAP feature group importance (highest to lowest): Content > Interactivity > Verbal Style > Nonverbal Style
- Key positive predictors: moderate information density, active listening, balanced buyer-to-seller share of voice, linguistic style matching, collaborativeness, moderate hand gesture rate
- Politeness has nonlinear effect—excessive politeness hurts performance
- 78% of hybrid improvement over pure AI attributable to human input; 22% from AI-human Bayesian synergy
- Task-based hybrid: human evaluation of only first two stages (Approach + Needs Identification, ~7 min) achieves most cost-effective accuracy
- Gender heterogeneity in SHAP: head movement, active listening, hand gestures more important for men; collaborativeness, politeness, information density more important for women

## Key Figures

![[image_000005_9b8a7ac6f8da96a47063b57b26e8fa257c9689ba131b917e140ecc366422c283.png]]

![[image_000013_ad99489f43206744c717213603ac9bb006839ca5d05c2a125b263c05d6b0561f.png]]

![[image_000014_34a8837136f4fe813282439a5a7af181b2bdf30662671d860e6da2fdbc425066.png]]

## Notes
