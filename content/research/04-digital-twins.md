---
number: "04"
key: digital-twins
title: Hematopoietic digital twins
short: Could we simulate a patient's blood system before choosing how to treat it?
stage: proposed
figure: twin
figure_caption: One patient's observed course, continued by several simulated futures.
questions:
  - What is the simplest model of hematopoiesis that can be fitted to a single patient's data?
  - How should a model be updated as new laboratory and molecular measurements arrive?
  - When is a simulated outcome reliable enough to inform a decision?
approaches:
  - Mechanistic models of stem cell self-renewal and differentiation
  - Machine learning for parameter inference and patient-specific calibration
  - Integration of longitudinal clinical data, single-cell genomics and spatial information
  - Explicit uncertainty in every simulated trajectory
completed: []
ongoing: []
proposed:
  - A calibrated model of hematopoietic recovery after transplantation, fitted to longitudinal blood counts.
  - Graft composition from single-cell profiles as patient-specific starting conditions.
  - Prospective evaluation of simulated trajectories against observed recovery.
significance: >-
  A validated twin would allow treatment options to be compared for one patient
  computationally, before any of them is tried.
---
Prediction tells us what is likely to happen. It does not tell us what would happen if we acted differently. A digital twin, meaning a computational model calibrated to one patient and updated as data arrive, is designed for that second question. The three themes above supply its parts: cell states, tissue context and longitudinal clinical data. This is the program I intend to build as an independent investigator.
