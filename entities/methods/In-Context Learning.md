---
type: entity
entity_type: method
read: true
aliases:
  - ICL
  - Few-Shot Prompting
  - Few-Shot Learning
---

# In-Context Learning

## Description

A method for using Large Language Models to perform tasks — including data fitting and prediction — by providing input-output examples ==directly in the prompt, without updating model weights==. The LLM "learns" the task from the few-shot examples and generates predictions for new inputs. ICL leverages the transformer's attention mechanism to identify patterns in the provided examples and extrapolate to unseen data.

## Variants & Tools

- **Few-shot ICL**: Small number of examples (e.g., 10–20) included in the prompt. Standard practice for most LLM applications.
- **Large-scale ICL**: Hundreds of examples (e.g., 500+) within the context window. Possible with long-context models but does not necessarily improve performance.
- **Zero-shot**: No examples provided; the model relies entirely on pre-training knowledge.
- **Tools**: OpenAI API (GPT-4o-mini batch processing), Hugging Face Transformers (Llama models), TabPFN (tabular foundation model with ICL up to 10,000 instances).
- **Key parameters**: Number of examples (K), example selection strategy, prompt format, generation temperature (typically 0 for deterministic outputs).

## Papers in This Wiki

- [[liu_etal2025_llm_robustness]] — primary analysis | ICL with 10, 20, and 500 examples on GPT-4o-mini and Llama-3-8B-instruct; demonstrated competitive but non-robust predictive performance

## Methodological Considerations

- **Prompt sensitivity**: ICL predictions are sensitive to example ordering, variable naming, and data formatting — even when these are irrelevant to the task (Liu et al., 2025).
- **U-shaped attention**: First and last examples in the prompt receive disproportionate attention, biasing predictions toward positional rather than informational relevance.
- **Context window limits**: Number of examples constrained by model context length.
- **No weight updates**: Unlike fine-tuning, ICL does not modify the model, making it faster but potentially less stable.
- **Reproducibility concern**: Token generation randomness (even at temperature 0) and sensitivity to representational choices make exact replication difficult.

## Notes

For IS researchers, ICL represents an accessible but potentially unreliable method for data-driven prediction. Its ease of use (no training required) makes it attractive as a quick analytical tool, but the lack of robustness to task-irrelevant variations documented by Liu et al. (2025) suggests it should be used cautiously — especially when reproducibility matters.
