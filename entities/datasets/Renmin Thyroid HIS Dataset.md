---
type: entity
entity_type: dataset
read: false
aliases:
  - "Renmin Hospital Thyroid Surgery HIS Corpus"
provider: "Renmin Hospital of Wuhan University — Thyroid Surgery Department"
access: "Restricted / de-identified upon reasonable request"
url: ""
---

# Renmin Thyroid HIS Dataset

## Description

A de-identified retrospective corpus of **6,214 hospitalization episodes** from the Thyroid Surgery Department at Renmin Hospital of Wuhan University, spanning **January 1, 2018 to December 31, 2022**. Each episode corresponds to one complete hospital stay (2–28 days) and pairs unstructured Hospital Information System (HIS) records with a clinician-authored reference discharge summary. Records are Chinese-language and span 10+ HIS tables, including Doctor's Advice, Clinical Lab, Nursing, Physical Signs, Blood Glucose, Inspection, Diagnosis, Pathology, Progress Notes. Approved under Wuhan University Medical Research Ethics protocol WDRY2024-K038.

## Variables & Structure

- **Unit of analysis**: one hospitalization episode (one patient, one stay).
- **Input**: concatenated unstructured HIS records per episode — diagnostic reports, lab results, nursing notes, physician orders, progress notes, pathology. Post-preprocessing token length: 636–2,357 tokens per episode.
- **Target**: one reference discharge summary per episode, written by an attending physician or senior resident during routine clinical care. Five canonical sections: Chief Complaint, Operation & Procedure, Hospital Course, Condition at Discharge, Type of Discharge.
- **Splits**: 70 / 15 / 15 → 4,349 train / 932 validation / 933 test.
- **Preprocessing**: deduplication via **MinHash**, privacy filtering via **regular-expression matching**, spelling correction, acronym expansion, medical terminology normalization; conflicting same-timestamp values retained with provenance labels rather than auto-resolved.

## Access & Licensing

- **Access**: Not publicly available due to patient confidentiality constraints. De-identified subsets may be obtained from the first author on reasonable request.
- **Restrictions**: Intranet-only processing environment; no redistribution; ethics-approved use only. Data were extracted between 2023-03-15 and 2023-05-20 under hospital intranet protocols.

## Papers in This Wiki

- [[li_etal2026_discharge_summary]] — primary training / evaluation corpus | Used for LoRA / QLoRA / DoRA fine-tuning of Qwen2-7B, Mistral-7B, Llama3-8B, and for benchmarking few-shot / CoT / self-evaluation inference strategies. 200 summaries from the test set were stratified-sampled for qualitative human evaluation (Fleiss' κ 0.78–0.83).

## Related Datasets

*(None yet indexed. Public Chinese medical NLP corpora such as cMedQA, CHIP-MDCFNPC, or the MIMIC-CN derivatives could serve as related resources for generalization studies — not yet in this wiki.)*

## Methodological Considerations

- **Single-site bias**: One hospital, one department (thyroid/breast surgery). Generalization to other hospitals, specialties, or documentation cultures is not established — called out explicitly as a limitation in Li et al. (2026).
- **Language specificity**: Chinese clinical text; model performance likely depends on base-model Chinese pretraining (Qwen2 dominates Mistral/Llama3 on this corpus).
- **Heterogeneous input lengths**: Natural variability (636–2,357 tokens) is preserved without truncation — a strength for ecological validity but a challenge for context-length-limited models.
- **Conflict handling**: Records with identical timestamps but conflicting values are flagged rather than resolved, supporting downstream self-evaluation but potentially confusing naive models.
- **Privacy**: Regex-based privacy filtering is coarse — downstream users should assume some residual PII risk and process under equivalent controls.

## Notes

A useful testbed specifically because the documentation culture (Chinese-language, tertiary hospital, thyroid/breast surgery) is underrepresented in publicly available medical NLP corpora. The pairing of unstructured multi-table HIS input with a clinician-authored reference makes it particularly well-suited for studying omission-style failure modes, which is precisely where Li et al.'s iterative self-evaluation mechanism shows its largest gains.
