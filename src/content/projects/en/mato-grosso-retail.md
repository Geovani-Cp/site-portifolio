---
locale: en
translationKey: varejo-mt
slug: mato-grosso-retail
title: Retail data mining in Mato Grosso
area: Applied Statistics · Market Intelligence
summary: Analysis of 279,623 retail establishments in Mato Grosso in the November 2026 CNPJ registry snapshot, comparing municipalities, registration statuses, and CNAE industry classes.
technologies: [R, SQL, DuckDB, Statistical modeling, Data visualization]
repository: https://github.com/Geovani-Cp/mineracao-de-dados-varejo-mt
order: 1
featured: true
figure:
  title: Model discrimination on the test set
  caption: "ROC AUC on a scale from 0 to 1. The positive class is deregistered (BAIXADA). The test set contains 55,925 establishments. The baseline predicts the majority class; an AUC of 0.5 indicates no discrimination."
  source: https://github.com/Geovani-Cp/mineracao-de-dados-varejo-mt/blob/36c26fdd0d565ca6f9b7dc956224fc969cf894a1/resultados-referencia/metricas.csv
  format: decimal
  values:
    - { label: Baseline model, value: 0.5 }
    - { label: Logistic regression, value: 0.8399592623683293 }
    - { label: Random forest, value: 0.8633924597662322 }
---

## Context

In a snapshot of the retail registry, the age and activity mix can vary considerably between segments. The crude share of active establishments can tell a different story when industry classes are compared under a common age distribution.

## Research question

How does registration status vary across CNAE industry classes in Mato Grosso retail, and how does the comparison change after age standardization?

## Objectives

- Describe the snapshot by municipality, registration status, and CNAE class.
- Compare crude and age-standardized proportions.
- Assess how well a baseline, logistic regression, and random forest distinguish the statuses observed in the snapshot.

## Data source

The study uses Brazil’s business registry (CNPJ) from November 2026. The unit of analysis is the **establishment**. The subset includes **279,623 active or deregistered establishments**, **264,923 companies**, and **35 CNAE industry classes**. The [SQL preparation script](https://github.com/Geovani-Cp/mineracao-de-dados-varejo-mt/blob/36c26fdd0d565ca6f9b7dc956224fc969cf894a1/consultas-etapa1.sql) documents the joins and validation queries.

## Exploratory analysis

| Registration status | Records | Share | Median age |
| --- | ---: | ---: | ---: |
| Active | 102,395 | 36.62% | 4 years |
| Deregistered | 177,228 | 63.38% | 16 years |

The age difference motivated comparisons by age group. The shares in the table describe the entries observed on the reference date.

## Methodology

The shares of active establishments were directly standardized using the age distribution of the full subset as weights. The age groups were 0–2, 3–5, 6–10, 11–20, and 21 years or more. The [versioned ranking](https://github.com/Geovani-Cp/mineracao-de-dados-varejo-mt/blob/36c26fdd0d565ca6f9b7dc956224fc969cf894a1/resultados-referencia/ranking.csv) also records indicators of data support.

## Statistical modeling

The modeling stage compares a majority-class baseline, logistic regression, and random forest. The test set contains **55,925 establishments**, with deregistered as the positive class. Published accuracy values use a threshold of **0.5**, while ROC AUC summarizes discrimination without fixing that threshold.

## Results

- The active share for motor fuel retailers rose from **32.06%** in the crude comparison to **57.78%** after standardization, moving from 28th to 3rd in the ranking.
- On the test set, the random forest achieved **78.49%** accuracy, compared with **76.74%** for logistic regression. The 95% confidence interval for the accuracy gain, clustered by company, was **1.48 to 2.01 percentage points**.

The [versioned report](https://github.com/Geovani-Cp/mineracao-de-dados-varejo-mt/blob/36c26fdd0d565ca6f9b7dc956224fc969cf894a1/README.md) documents denominators, comparisons, and results.

## Original visualizations

The AUC chart above uses values from the reference CSV. The repository also contains the [original chart of crude and standardized proportions](https://github.com/Geovani-Cp/mineracao-de-dados-varejo-mt/blob/36c26fdd0d565ca6f9b7dc956224fc969cf894a1/resultados-referencia/figuras/05-bruta-e-padronizada.png), which shows how the industry classes shift in the ranking.

## Limitations

The study is cross-sectional and includes only establishments observed as active or deregistered. Adjustment may extrapolate to profiles with limited data support. The comparisons do not estimate causality, survival, or profitability; the observed registration status does not provide a forecast of closure.

## Conclusions

Age composition affects the relative position of industry segments in the ranking. In the documented test, random forest distinguished observed registration status better than logistic regression.

## Next steps

One possible extension is to apply the same protocol to a different reference date and assess the stability of the estimates and data support by age group and industry class.
