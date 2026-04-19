---
read: false
type: entity
entity_type: construct
aliases:
  - "Nonverbal Communication"
  - "Nonverbal Style"
related_theories:
  - "Elaboration Likelihood Model"
---

# Body Language

## Definition

Body Language refers to nonverbal communication conveyed through physical movements, postures, and gestures during interpersonal interaction. In sales and persuasion contexts, body language serves as a peripheral cue that signals engagement, confidence, enthusiasm, and rapport. Key dimensions include hand gestures, head movements, torso positioning, and spatial behavior.

## Measurement

In Chakraborty et al. (2025), body language is extracted from interview video using OpenPose (Cao et al. 2019), which tracks 25 body keypoints per frame. Raw keypoint coordinates are converted into four higher-level metrics normalized to body proportions (forearm length, shoulder width, neck length) to account for individual body size differences: (1) hand gesture rate (frequency of hand position changes), (2) head movement rate, (3) distance between hands, and (4) torso angle relative to vertical. Normalization ensures that metrics capture genuine behavioral differences rather than body size artifacts.

## Papers in This Wiki

- [[chakraborty_etal2025_persuasion_ai]] — IV | Four OpenPose-derived metrics normalized by body proportions; moderate hand gesture rate and head movement are positive predictors of sales ability; distance between hands is the feature where AI-human disagreement is greatest, suggesting humans better interpret gestural context

## Related Constructs

- [[Verbal Style]] — verbal and nonverbal style jointly constitute the peripheral route of persuasion
- [[Latent Sales Ability]] — predicted by body language features (nonverbal style has lowest but significant incremental SHAP impact)

## Notes

An interesting finding from Chakraborty et al. (2025) is that "distance between hands" is the feature most driving the gap between AI and hybrid predictions, suggesting that humans can interpret the contextual meaning of hand positioning (enthusiasm vs. nervousness) better than the AI model.
