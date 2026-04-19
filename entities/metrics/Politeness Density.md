---
type: entity
entity_type: metric
read: false
aliases:
  - "Politeness Score"
metric_type: "style"
range: "[0, 1]"
direction: "higher-is-better (within a target band)"
---

# Politeness Density

## Definition

A token-level rate at which a text uses politeness markers from Stanford's politeness strategy taxonomy (Danescu-Niculescu-Mizil et al., 2013). For a generated text e, extract spans matching predefined politeness strategies (e.g., gratitude expressions like "thank you" / "appreciate"; deference markers like "please"), then compute:

d(e) = matched tokens / total tokens

In Cheng et al. (2025), the reward is further scaled and capped: r_polite(e) = min(1, 4 × d(e)), which saturates at d(e) = 0.25. This scaling gives the politeness reward the same [0, 1] range as the readability reward so the two components contribute equally to the combined tone reward.

## Interpretation

- **d ≈ 0.2-0.25**: A level that feels polite without being formulaic or obsequious.
- **d → 0**: Bare, impersonal communication.
- **d → 0.35+**: Over-saturated with politeness markers, potentially undermining credibility.

For consumer-facing financial messaging, the goal is polite-but-not-formulaic phrasing, which is why Cheng et al. (2025) cap the reward at 0.25 rather than encouraging unbounded politeness.

## Papers in This Wiki

- [[cheng_etal2025_lexma]] — reward signal & evaluation metric | One of two components in the GRPO-Step2 tone reward (the other is Flesch-Kincaid readability). Mean politeness density moved from 0.223 (raw Qwen) → 0.169 (after correctness tuning, an unintended drop) → 0.223 (after tone tuning, restored to target band). Demonstrates that decision-correctness RL alone can degrade consumer-facing tone, motivating a separate tone-tuning stage.

## Related Metrics

- [[Flesch-Kincaid Grade Level]] — complementary style dimension; together form LEXMA's tone-oriented reward

## Notes

Politeness density is one example of a rule-based, cheap-to-compute style metric that can serve as an RL reward. Its main advantage over learned classifiers is determinism and transparency — researchers and regulators can inspect exactly which phrases trigger a reward. Its main limitation is that it measures surface-level markers rather than felt politeness; an LLM could learn to stuff "please" and "thank you" without actually being gracious, which is why reward capping (saturation at 0.25) matters.
