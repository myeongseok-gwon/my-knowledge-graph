---
type: entity
entity_type: dataset
read: true
aliases:
  - Home Mortgage Disclosure Act
  - HMDA LAR
  - HMDA Loan Application Register
provider: CFPB / FFIEC
access: Public
url: https://ffiec.cfpb.gov/data-publication/
---

# HMDA

## Description

The ==Home Mortgage Disclosure Act== Loan Application Register — a nationwide, application-level corpus of U.S. mortgage records reported by covered financial institutions. Published annually by the Consumer Financial Protection Bureau (CFPB) and the Federal Financial Institutions Examination Council (FFIEC), HMDA data supports fair-lending analysis, mortgage-market research, and regulatory oversight. ==Unit of analysis is the individual loan application==; the dataset covers millions of applications per year across the U.S.

## Variables & Structure

The HMDA Loan Application Register includes standardized fields such as:
- **Loan attributes**: loan amount, interest rate, loan purpose, lien status, occupancy type, property value, term
- **Applicant attributes**: ==gross annual income, debt-to-income (DTI) ratio, combined loan-to-value (CLTV) ratio==
- **Outcome**: ==`action_taken` code (1 = loan originated, 3 = denied==, plus other statuses)
- **Geography**: census tract identifiers
- **Tract demographics**: minority population share, median family income relative to MSA/MD, owner-occupied units

**Fields typically excluded** for downstream modeling:
- Protected-class attributes (race, ethnicity, sex) — dropped to conform with fair-lending law
- Post-origination fields (total loan costs, points and fees, lender credits) — undefined before the credit decision

## Access & Licensing

Free and public access via the CFPB HMDA data portal. No registration required; field definitions documented at `https://ffiec.cfpb.gov/documentation/publications/loan-level-datasets/lar-data-fields`. Data can be redistributed with attribution.

## Papers in This Wiki

- [[cheng_etal2025_lexma]] — primary training & evaluation dataset | Restricts to 2024 subset to mitigate LLM memorization; keeps only action_taken ∈ {1, 3}; drops protected-class attributes and post-origination fields; ~1M+ applications total; uses 30,000 for SFT, 15,000 for GRPO-Step1, 1,000 for GRPO-Step2, held-out test set for evaluation; oversamples denied applications to 50/50 class balance

## Related Datasets

*None yet indexed in this wiki.*

## Methodological Considerations

- **Class imbalance**: ==~75% of applications are approved==; denied cases are the minority class and typically require oversampling or class-weighted training.
- **Privacy-preserving omissions**: Detailed credit histories, repayment patterns, and granular delinquency data are not included, which limits predictive performance relative to institution-level datasets. Cheng et al. (2025) note this as a limitation.
- **LLM memorization risk**: Older HMDA years may be present in LLM pretraining corpora. Restricting to recent years (e.g., 2024) helps mitigate leakage for foundation-model evaluation.
- **Fair-lending constraints**: Protected-class attributes must be handled carefully. Most predictive-modeling studies exclude them to avoid disparate-treatment concerns, though this prevents direct fairness auditing.
- **Tabular-to-text conversion**: For LLM applications, records are typically serialized into narrative prompts using template-based approaches (Fang et al., 2024; Hegselmann et al., 2023).

## Notes

HMDA is the canonical public dataset for U.S. mortgage-lending research. Its combination of scale, standardization, and public availability makes it well-suited for benchmarking LLM-based decision systems in a high-stakes regulatory setting. IS researchers using HMDA should be transparent about which year/subset is used and how protected-class information is handled.
