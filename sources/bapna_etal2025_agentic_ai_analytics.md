---
type: source
source_type: paper
title: "Agentic AI and Managers' Analytics Capabilities: An Exploration"
authors:
  - Ravi Bapna
  - Sofia Bapna
  - Pankaj Kumar
  - Vandith Pamuru
  - Akhmed Umyarov
  - Mochen Yang
year: 2025
journal: SSRN Working Paper
doi: ""
abstract: As firms across industries adopt data-driven decision-making practices, the need for managers fluent in advanced analytics has grown increasingly urgent. Business schools have responded by expanding advanced analytics offerings in MBA programs, but the wide range of student backgrounds—spanning 'poets and quants'—poses challenges for uniformly developing these capabilities. Can agentic-AI tools help bridge this gap? We investigate this question through a field deployment of a no-code, agentic-AI tool—functioning as a virtual data scientist—in a core analytics course at a top-30 global MBA program. This tool allows students to solve machine learning problems using natural language across a range of tasks, including segmentation, classification, prediction, and text analytics. Using detailed logs of student-agent interactions and closed-book final exam scores, we examine (1) whether use of the agentic-AI agent improves learning outcomes, (2) whether usage patterns differ across students, and whether these differences affect learning, and (3) what mechanisms link agentic-AI usage with learning outcomes.
theories:
  - Self-Regulated Learning Theory
  - Cognitive Load Theory
  - Zone of Proximal Development
constructs:
  - AI Usage Intensity
  - Self-Efficacy
methods:
  - OLS Regression
read: true
status: processed
date_added: 2026-04-13
raw_path: raw/papers/ssrn-5293722.pdf
---

# Agentic AI and Managers' Analytics Capabilities: An Exploration

**Ravi Bapna, Sofia Bapna, Pankaj Kumar, Vandith Pamuru, Akhmed Umyarov, Mochen Yang (2025).** *SSRN Working Paper.*

## Summary

This paper investigates whether agentic-AI tools can help MBA students develop stronger analytics capabilities. The authors deploy a no-code agentic-AI system called "DataAnalystBot" — a virtual data scientist built on OpenAI's Assistant API with RAG architecture — in a required core analytics course at a top-30 global MBA program. The tool allows 425 students to solve machine learning problems (segmentation, classification, prediction, text analytics) using natural language rather than R or Python, interacting via Slack across five realistic business cases.

The study examines three research questions: (1) ==whether greater agentic-AI usage improves learning==, (2) ==whether usage patterns differ by student performance level==, and (3) ==what mechanisms link usage to outcomes==. Learning is measured through a ==closed-book==, proctored, pen-and-paper final exam — isolating internalized knowledge from AI-augmented performance. The authors find that ==doubling agentic-AI usage increases final exam scores by 0.624 points== (about 1.56 percentage points, p < 0.01), a meaningful effect exceeding the gap between an A and an A-.

A key finding is the "equalizer paradox": ==lower-performing students (by prior GPA) use the tool less frequently but benefit significantly more when they do engage==. The negative interaction between AI usage and prior GPA (beta = -0.484, p < 0.05) supports the compensatory effect — agentic AI narrows rather than widens the performance gap. This equalizer effect is concentrated in applied problem-solving questions (not objective knowledge questions) and specifically in "going-to-the-gym" mode — actively working through business cases with the tool — rather than using it for exam preparation or passive observation.

The paper draws on self-regulated learning theory, cognitive load theory, and Vygotsky's Zone of Proximal Development to explain these patterns. Multiple robustness checks — ceiling effect tests, observational learning controls, GMAT/work experience controls, and a falsification test using pre-treatment GPA — support the causal interpretation.

## Theories

- **[[Self-Regulated Learning Theory]]** — Role: base model. Used to argue that AI prompting initiates metacognitive learning loops (question generation, hypothesis testing, feedback integration) that deepen learning.
- **[[Cognitive Load Theory]]** — Role: explanatory mechanism. Used to explain why lower-performing students engage less (higher intrinsic cognitive load from AI interactions) and why higher-performing students extract value more efficiently.
- **[[Zone of Proximal Development]]** — Role: explanatory mechanism. Used to explain why lower-performing students benefit more per interaction — their wider ZPD means each scaffolded interaction covers more conceptual ground.

## Constructs

| Construct | Role | Measurement |
|-----------|------|-------------|
| [[AI Usage Intensity]] | IV | Log-transformed total number of prompts sent to DataAnalystBot: log_n_msg = log2(n_msg + 1). Mean = 4.51, SD = 1.52 |
| Exam Performance | DV | Proctored, closed-book, pen-and-paper final exam score (0-40 scale). Mean = 29.38, SD = 5.16 |
| Prior Academic Performance | Moderator | Term 1 GPA (prev_GPA). Mean = 3.25, SD = 0.49 |
| Prompt Length | Control | Average number of words per prompt. Mean = 14.72, SD = 6.99 |
| Prompt Similarity | Control | Average cosine similarity between student prompts and instructor demo prompts (Sentence Transformer embeddings). Mean = 0.51, SD = 0.18 |
| [[Self-Efficacy]] | Theoretical (not measured) | Discussed as mechanism explaining why lower-performing students avoid AI engagement despite equal access |

## Methods

- **Research Design**: Field study / quasi-experiment (deployment of agentic-AI tool in a natural educational setting, no randomized control group)
- **Analysis**: [[OLS Regression]] with team-level clustered standard errors (tool: not specified, likely Stata or R)
- **Sample**: N = 425 MBA students, 13,889 student prompts, 7 course sections, 3 instructors
- **Context**: Core analytics course at a top-30 global MBA program, July-August 2024

## Key Findings

- Doubling agentic-AI usage increases final exam score by 0.624 points (1.56 pp, p < 0.01), Adj. R² = 0.529
- Higher prior GPA is associated with ~30% more prompts (beta = 0.384, p < 0.01), supporting the usage gap (H2)
- Negative interaction between AI usage and prior GPA (beta = -0.484, p < 0.05): lower-performing students benefit more per unit of usage (supports H3a over H3b)
- Subsample analysis: low performers show significant effect (beta = 1.240, p < 0.01); high performers show positive but non-significant effect (beta = 0.294)
- The equalizer effect is concentrated in applied problem-solving exam questions (Q4), not objective knowledge questions (Q1-Q3)
- "Going-to-the-gym" mode (active case work) drives the equalizer effect (beta = -0.205, p < 0.05), not exam preparation usage
- Results robust to ceiling effect controls, observational learning (team-level variables), GMAT/work experience controls, and falsification test (Term 2 GPA as placebo outcome)

## Key Figures

![[bapna_etal2025_dataanalystbot_architecture.png]]
*Figure 1. DataAnalystBot Architecture — Students interact via Slack; the bot uses RAG with GPT-4o to query case materials, monitored by instructors.*

## Notes
