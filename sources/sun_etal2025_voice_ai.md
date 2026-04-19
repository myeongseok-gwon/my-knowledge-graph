---
type: source
source_type: paper
title: The Effect of Voice AI on Digital Commerce
authors:
  - Chenshuo Sun
  - Zijun Shi
  - Xiao Liu
  - Anindya Ghose
year: 2025
journal: Information Systems Research
doi: 10.1287/isre.2022.0140
abstract: This research examines the impact of voice-activated shopping assistants, such as Alibaba's Tmall Genie, on consumer behavior in online shopping. Analyzing real-world purchase data using econometric models, this work finds that the average consumer's weekly spending on Alibaba increased by 16.6% within the first four months after adopting voice AI. Additionally, we explore specific product features that moderate the effect of Genie adoption by examining the repeat purchase and product substitutability and familiarity, supporting a mechanism that involves reducing information acquisition costs. The positive effects of Genie adoption remain significant on repeat purchases in the long term, although they attenuate over time. Furthermore, our analyses reveal that on average, the voice channel has a positive spillover effect on spending on the PC channel but no significant effect on the mobile channel. The channel dynamics are contingent on specific shopping contexts. These results demonstrate that voice AI devices with shopping capabilities can enhance the growth of the affiliated e-commerce platform.
theories:
  - Transaction Cost Theory
  - Novelty Effect
  - Channel Complementarity and Cannibalization
constructs:
  - Voice AI Adoption
  - Consumer Spending
  - Information Acquisition Cost
  - Product Substitutability
  - Product Familiarity
  - Channel Spillover
methods:
  - Difference-in-Differences
  - Propensity Score Matching
  - Instrumental Variable
read: true
status: processed
date_added: 2026-04-09
raw_path: raw/papers/exemplary-voice-ai.pdf
---

# The Effect of Voice AI on Digital Commerce

**Chenshuo Sun, Zijun Shi, Xiao Liu, Anindya Ghose (2025).** *Information Systems Research.*
DOI: 10.1287/isre.2022.0140

## Summary

This paper is the first large-scale empirical study examining ==how consumer adoption of voice-activated shopping assistants affects e-commerce consumption==. Using archival purchase data from Alibaba's Tmall platform covering 38,179 consumers over 31 weeks in 2019, the authors investigate the causal impact of adopting Tmall Genie—Alibaba's voice AI device—on subsequent spending behavior. The study employs ==propensity score matching combined with difference-in-differences== estimation to address self-selection into treatment, finding that the ==average consumer's weekly spending increased by 16.6%== (RMB 5.719 per week) ==within the first four months after voice AI adoption==.

The paper explores the mechanism underlying this spending increase through ==product-level heterogeneity== analyses. The positive effect is concentrated in ==repeat purchases, familiar product categories==, and ==less substitutable goods==—all contexts where ==information acquisition costs are low==. This supports a transaction cost reduction mechanism: voice AI lowers the friction of reordering known products but is less effective for products requiring extensive search and comparison due to the inherent limitations of auditory information processing. ==The treatment effect attenuates over time consistent with a novelty effect, though it remains significant for repeat purchases in the long term.==

A key contribution is the analysis of cross-channel spillover effects. Voice AI adoption produces a ==positive spillover on PC channel spending (driven by repeat purchases) but no significant overall effect on mobile spending==. Category-level analyses reveal nuanced dynamics: for familiar items, voice AI cannibalizes PC spending (consumers switch to voice), while for unfamiliar items, voice AI complements the PC channel (consumers transition from voice-initiated conversations to the PC's richer visual interface). These findings provide the first empirical evidence on how voice AI as a new shopping channel reshapes the existing multichannel ecosystem.

## Theories

- **[[Transaction Cost Theory]]** — Role: base mechanism. The paper argues voice AI reduces information acquisition costs (a form of transaction cost), particularly for repeat, familiar, and low-substitutability products, thereby increasing spending.
- **[[Novelty Effect]]** — Role: tested. The temporal attenuation of voice AI's positive impact on spending is attributed to the novelty effect—initial curiosity drives higher engagement that diminishes as the technology becomes familiar.
- **[[Channel Complementarity and Cannibalization]]** — Role: tested. The paper empirically examines whether voice AI complements or cannibalizes existing PC and mobile channels, finding context-dependent dynamics.

## Constructs

| Construct | Role | Measurement |
|-----------|------|-------------|
| [[Voice AI Adoption]] | IV (Treatment) | Binary: whether consumer adopted Tmall Genie during the first week of July 2019 |
| [[Consumer Spending]] | DV | Total weekly spending on Tmall (RMB), aggregated at user-week level across 137 product categories |
| [[Information Acquisition Cost]] | Mechanism | Proxied through three moderators: repeat vs. new purchase, product substitutability, product familiarity |
| [[Product Substitutability]] | Moderator | Binary classification of product categories as low vs. high substitutability based on prior literature |
| [[Product Familiarity]] | Moderator | Number of times a product category was purchased by the consumer in the pretreatment period |
| [[Channel Spillover]] | DV | Spending in PC and mobile channels separately, decomposed into new and repeat purchases |

## Methods

- **Research Design**: Quasi-experiment using archival observational data with [[Propensity Score Matching]] + [[Difference-in-Differences]]
- **Analysis**: [[Difference-in-Differences]] with individual and week fixed effects on PSM-matched sample; [[Instrumental Variable]] approach as robustness check (using random coupon allocation as instrument in a supplementary dataset)
- **Sample**: N = 38,179 consumers (693 adopters, 37,486 nonadopters); 5.59 million transactions; 1:5 matching with replacement yielded 693 treated + 3,192 matched controls
- **Context**: Alibaba Tmall e-commerce platform, China, April–October 2019

## Key Findings

- Voice AI adoption increased average weekly spending by 16.6% (+RMB 5.719/week, p < 0.01) in the first four months post-adoption
- Positive effect concentrated in repeat purchases (+RMB 5.600, p < 0.001) with no significant effect on new purchases (+RMB 0.119, n.s.)
- Low product substitutability positively moderates the effect (β = 0.823, p < 0.001); product familiarity also positively moderates (β = 0.259, p < 0.001)
- Novelty effect confirmed: treatment effect strongest short-term (+RMB 10.17, p < 0.05), diminishing to medium-term (+RMB 7.796, p < 0.01) and insignificant long-term (+RMB 3.583, n.s.) for overall spending
- Repeat purchases in voice channel remain significant even long-term (+RMB 1.538, p < 0.001)
- Positive spillover to PC channel (+RMB 2.157, p < 0.001); no significant effect on mobile channel
- Spending increase driven by purchase quantity, not higher prices
- Older consumers (≥45) equally capable of benefiting from voice AI

## Key Figures

![[image_000003_1870dee144bde9e968841ed3593351c916c62a60f23dd9b6774e354655bf5a9f.png]]

## Notes
