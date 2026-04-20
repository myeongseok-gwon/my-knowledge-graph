---
type: entity
entity_type: method
read: false
aliases:
  - "CoT"
  - "CoT Prompting"
---

# Chain-of-Thought Prompting

## Description

An inference-time prompting technique that elicits multi-step reasoning from a Large Language Model by instructing it (or exemplifying) to generate intermediate reasoning steps before the final answer (Wei et al., 2022, *NeurIPS*, arXiv:2201.11903). CoT typically improves performance on tasks requiring arithmetic, logical, or commonsense reasoning, and — as in Li et al. (2026) — on structured generation tasks that benefit from decomposing the input before producing the output.

## Variants & Tools

- **Few-shot CoT**: exemplars in the prompt include explicit reasoning traces.
- **Zero-shot CoT**: a trigger phrase such as "Let's think step by step" is appended to induce reasoning without exemplars (Kojima et al., 2022).
- **Self-consistency CoT**: sample multiple reasoning traces and majority-vote the final answer.
- **Tree/Graph-of-Thought**: generalizations that branch and evaluate intermediate states.

## Papers in This Wiki

- [[li_etal2026_discharge_summary]] — inference-time baseline | CoT prompting compared against few-shot and self-evaluation across Qwen2-7B, Mistral-7B, Llama3-8B. CoT beats few-shot but trails self-evaluation (Qwen2-7B ROUGE-L: few-shot 0.391 → CoT 0.446 → self-evaluation 0.451; BLEU 0.15 → 0.20 → 0.24).

## Methodological Considerations

- **When to use**: Tasks with multi-step reasoning, structured outputs, or where input decomposition is helpful.
- **Cost**: Longer outputs (and sometimes longer inputs) mean more tokens per call.
- **Diminishing returns with self-refinement**: CoT provides one forward reasoning pass; Li et al. (2026) show that an *iterative* re-evaluation loop (self-evaluation) captures gains CoT alone misses, particularly for completeness checks against segmented input.
- **Hallucination risk**: CoT can rationalize wrong answers with plausible-sounding traces — combining with verification passes (e.g., self-evaluation, critics) is often necessary in high-stakes settings.

## Notes

CoT is the standard middle-tier baseline in modern LLM generation benchmarks — stronger than few-shot, weaker than multi-turn refinement loops. Li et al. (2026) illustrate the latter gap: when completeness against a structured source is the goal, a closed-loop that re-checks each input segment outperforms any single reasoning pass, however well-structured.
