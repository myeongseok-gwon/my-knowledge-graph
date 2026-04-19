---
read: true
type: entity
entity_type: construct
aliases:
  - AI Engagement Intensity
  - GenAI Usage Frequency
related_theories:
  - Self-Regulated Learning Theory
---

# AI Usage Intensity

## Definition

AI Usage Intensity captures the frequency and depth of a user's engagement with AI tools, measured through behavioral traces such as ==prompt counts, interaction logs, or session duration==. Unlike binary access measures (access vs. no access), this construct treats AI engagement as a continuous variable, enabling researchers to study dosage effects. In educational contexts, higher usage intensity is theorized to reflect sustained cognitive investment and self-regulated learning behaviors rather than idle curiosity (Bapna et al. 2025).

## Measurement

- **Bapna et al. (2025)**: ==Log-transformed total number of prompts sent to an agentic-AI system==: log_n_msg = log2(n_msg + 1). Mean = 4.51, SD = 1.52 (raw prompts: 13,889 across 425 students). Decomposed into exam preparation usage (log_n_exam_prep) and business case work usage (log_n_case_work) for mechanism analysis.

## Papers in This Wiki

- [[bapna_etal2025_agentic_ai_analytics]] — IV | Measured as log-transformed prompt count; doubling usage associated with 0.624-point increase in exam scores (p < 0.01)

## Related Constructs

- [[Self-Efficacy]] — theorized antecedent; students with lower self-efficacy use AI tools less intensively despite equal access
- [[Voice AI Adoption]] — related construct measuring adoption of AI in a different domain (commerce rather than education)

## Notes

Bapna et al. (2025) make an important contribution by moving beyond binary "access vs. no access" measures that dominate the GenAI-in-education literature. Their continuous measurement reveals dosage effects and enables the identification of the "equalizer paradox" — that lower-performing students use AI less but benefit more. The decomposition into exam prep vs. case work usage further reveals that the type of engagement matters: active problem-solving ("going to the gym") drives learning gains more than passive exam preparation.
