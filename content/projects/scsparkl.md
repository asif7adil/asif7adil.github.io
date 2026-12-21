---
title: scSPARKL
category: Open-source framework
status: published
year: 2025
featured: true
order: 1
tagline: Distributed analysis of single-cell RNA-seq data on Apache Spark.
application: Single-cell datasets that exceed the memory of a single workstation.
contribution: Lead developer and first author.
languages: [Python, PySpark]
license: MIT
repository: https://github.com/asif7adil/scSPARKL
documentation: https://github.com/asif7adil/scSPARKL#readme
paper: https://doi.org/10.1038/s41598-025-12897-5
accession: ""
note: The published version is archived in this repository. A new version is in development.
---
scSPARKL runs the core steps of a single-cell workflow (reshaping, quality control, filtering, normalization, dimensionality reduction and clustering) as parallel Spark operations, with Parquet as the storage format. It works on a laptop or a cluster.
