---
number: "02"
key: single-cell-spatial
title: Single-cell and spatial multi-omics
short: How do cells organize into tissue ecosystems, and how do we compute on millions of them?
stage: completed
figure: spatial
figure_caption: Tissue sampled on a spatial grid, with neighborhoods grouped into ecotypes.
questions:
  - Which cellular neighborhoods recur across patients and anatomical sites?
  - How does a tumor's spatial organization change between primary and metastatic disease?
  - How can single-cell analysis scale without specialized hardware?
approaches:
  - Spatial transcriptomics and spatial ecotype analysis
  - Distributed computing with Apache Spark and Parquet
  - Normalization, feature selection, dimensionality reduction and clustering at scale
completed:
  - scSPARKL, a distributed framework for single-cell RNA-seq analysis (Scientific Reports, 2025).
  - Co-author on a spatial transcriptomic study of matched primary and metastatic pancreatic cancers (Nature Genetics, 2024).
  - A review of single-cell methods and their computational challenges (Frontiers in Neuroscience, 2021).
ongoing: []
proposed:
  - Applying spatial and multimodal profiling, including CITE-seq, to the bone marrow microenvironment.
significance: >-
  Spatial context shows where resistant or immunosuppressive neighborhoods sit
  within a tissue, information that is lost when the tissue is dissociated.
---
Sequencing individual cells tells us what is present in a tissue. It does not tell us how those cells are arranged, or how to analyze them once there are millions. My work addresses both: scalable algorithms for single-cell data, and spatial analysis of how cells form recurring communities within tumors.
