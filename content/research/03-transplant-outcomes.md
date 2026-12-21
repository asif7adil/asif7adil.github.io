---
number: "03"
key: transplant-outcomes
title: Machine learning for transplantation outcomes
short: Can routine laboratory data tell us, early enough to act, how a transplant will go?
stage: ongoing
figure: learning
figure_caption: Laboratory values over time, weighted by attention and combined into a prediction.
questions:
  - Can poor mobilizers be identified before mobilization starts?
  - Can one model use data from before and after G-CSF without being retrained?
  - How much prognostic information lies in laboratory values after transplantation?
approaches:
  - Transformer-based models for tabular clinical data (TabPFN)
  - Attention-aware neural networks that accept data from either time point
  - Survival modeling with longitudinal laboratory measurements
  - Validation in large external registry cohorts
completed:
  - Mobilization models developed in 1,160 healthy donors and validated in more than 19,000 from the CIBMTR registry (Bone Marrow Transplantation, 2026).
  - Survival models from longitudinal laboratory data in 500 allogeneic transplant recipients (Cell Transplantation, 2026).
ongoing:
  - Synthetic data generation to test and share survival models without exposing patient records.
proposed:
  - Joining clinical models with single-cell graft profiles, so that predictions can be explained biologically.
significance: >-
  Earlier identification of poor mobilizers leaves time to change the regimen, and
  early recovery signals could help direct closer follow-up to patients at higher risk.
---
Every donor and recipient generates a stream of blood counts. Most of it is read one value at a time. I develop models that read it as a whole, with attention to what a clinician needs from a prediction: that it arrives early, that it holds up in other hospitals, and that its reasoning can be inspected.
