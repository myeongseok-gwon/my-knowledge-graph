---
type: entity
entity_type: method
read: false
aliases:
  - "GRPO"
---

# Group Relative Policy Optimization

## Description

A ==reinforcement learning algorithm== for ==fine-tuning large language models== that eliminates the need for a separately trained reward model. For each input, GRPO samples a group of G complete output trajectories from the current policy, computes rewards for each, derives group-relative advantages (each trajectory's reward minus the group mean), and updates the policy using a clipped, KL-regularized surrogate objective. This approach is ==more compute-efficient than Proximal Policy Optimization (PPO)== because it ==avoids training and maintaining a separate critic/reward model.==

## Variants & Tools

- **Standard GRPO**: Single reward function, single adapter. Used for decision correctness optimization.
- **Multi-stage GRPO with modular adapters**: As in LEXMA (Cheng et al., 2025) — separate GRPO stages train separate LoRA adapters (ACC for correctness, TONE for style), enabling independent optimization of different objectives.
- **Reward types**: Binary accuracy rewards (decision correctness), rule-based rewards (readability grade, politeness density), or composite rewards.
- **Key parameters**: Group size G (number of sampled trajectories), clipping parameter ε, KL regularization coefficient β, learning rate.
- **Tools**: Hugging Face Transformers + TRL library; originally introduced in DeepSeek-R1 (Guo et al., 2025).
- **Objective**: J_GRPO(θ) = E[1/G Σ min(ρ·Â, clip(ρ, 1-ε, 1+ε)·Â)] - β·D_KL(π_θ ∥ π_θ_old)

## Papers in This Wiki

- [[cheng_etal2025_lexma]] — primary analysis | Two-stage GRPO: Step1 trains ACC adapter with binary accuracy reward (alternating expert/consumer prompts); Step2 trains TONE adapter with readability + politeness reward. G=8, learning rate 2×10⁻⁴, max generation 1,024 tokens, temperature 1.0 during training.

## Methodological Considerations

- **No reward model needed**: Uses group-relative comparisons instead of a trained value function, reducing compute and avoiding reward model overfitting.
- **Trajectory-level optimization**: Rewards are applied to complete Reasoning→Explanation→Prediction trajectories, not individual tokens, enabling credit assignment through the full generation chain.
- **Modular adapter separation**: When combined with LoRA adapters, different GRPO stages can optimize different objectives independently — e.g., freezing the correctness adapter while training the tone adapter preserves decision boundaries.
- **Label efficiency**: Can use simple rule-based rewards (binary accuracy, readability scores) rather than human-annotated quality labels.
- **Group size trade-off**: Larger G provides better advantage estimates but increases compute proportionally. Cheng et al. (2025) find G=8 sufficient.

## Notes

GRPO represents a significant methodological advance for IS researchers building LLM-based decision systems. Unlike PPO, it requires no separate reward model, making it more accessible for domain-specific fine-tuning. The combination with modular adapters — as demonstrated in LEXMA — provides a template for multi-objective optimization where different stakeholders have different quality requirements.
