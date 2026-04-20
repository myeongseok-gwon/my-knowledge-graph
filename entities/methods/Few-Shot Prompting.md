---
type: entity
entity_type: method
read: false
aliases:
  - "Few-Shot Learning"
  - "In-Context Few-Shot"
---

# Few-Shot Prompting

## Description

An inference-time technique in which a Large Language Model is given a small number of input-output exemplars (typically 1–8) within the prompt before the target query, so the model induces the task pattern from these examples and applies it to the new input. A specialization of [[In-Context Learning]]. Widely used as a baseline for generation tasks because it requires no weight updates — all adaptation happens in the prompt context.

## Variants & Tools

- **Zero-shot**: no exemplars, task described in instructions only.
- **Few-shot**: 1–8 exemplars; examples can be fixed or retrieved (e.g., via nearest-neighbor over an exemplar pool).
- **Chain-of-Thought few-shot**: exemplars include reasoning traces, leaking into the output format (see [[Chain-of-Thought Prompting]]).
- **Tools**: Any LLM inference stack (OpenAI API, vLLM, llama.cpp, HF Transformers).

## Papers in This Wiki

- [[li_etal2026_discharge_summary]] — inference-time baseline | Few-shot prompting evaluated against CoT and the authors' self-evaluation mechanism across Qwen2-7B, Mistral-7B, Llama3-8B. Few-shot underperforms both: for Qwen2-7B, ROUGE-L jumps from 0.391 (few-shot) to 0.446 (CoT) to 0.451 (self-evaluation); BERTScore 0.866 → 0.897 → 0.923.

## Methodological Considerations

- **When to use**: Rapid prototyping, settings where weight updates are infeasible, tasks with clear demonstrable patterns.
- **Limitations for complex generation**: Struggles with tasks requiring deep domain knowledge or long-context integration — Li et al. (2026) show few-shot trails CoT and self-evaluation on medical-summary generation.
- **Exemplar selection matters**: Quality and diversity of shown examples materially affect outputs.
- **Context window cost**: Each exemplar consumes tokens that could otherwise hold input data.

## Notes

Few-shot prompting is the natural starting baseline for any LLM generation study and is increasingly the "lower bound" against which more sophisticated inference-time strategies (CoT, self-refine, tool use) are compared. Li et al. (2026) provide a clear example of the typical pattern: few-shot < CoT < iterative self-evaluation, with roughly monotonic gains across a range of quality metrics.
