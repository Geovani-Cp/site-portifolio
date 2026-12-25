---
locale: en
translationKey: predicao-aprovacao
slug: student-pass-prediction
title: Predicting whether students will pass
area: Machine Learning · Education
summary: Comparison of classifiers that predict whether students will pass an exam using academic, behavioral, and socioeconomic factors.
technologies: [Python, Pandas, Scikit-learn, XGBoost, Classification models]
repository: https://github.com/Geovani-Cp/Prever_Aprovacao
order: 2
featured: true
figure:
  title: Test performance of the first random forest
  caption: "Passing is the positive class. Bars use a 0% to 100% scale; precision, recall, and F1 refer to the positive class. Values come from saved notebook outputs; the experiment was not rerun."
  source: https://github.com/Geovani-Cp/Prever_Aprovacao/blob/25fe32ec9df8de8aac432f93f29d8d88920f1aee/archive%281%29/DESEMPENHO_ALUNO.ipynb
  format: percent
  values:
    - { label: Accuracy, value: 0.9069591527987897 }
    - { label: Precision, value: 0.900355871886121 }
    - { label: Recall, value: 0.7270114942528736 }
    - { label: F1, value: 0.8044515103338633 }
---

## Context

The project explores binary classification using variables such as study hours, attendance, and previous scores. Passing is an operational definition for this exercise, based on the exam score.

## Research question

How well do the classifiers identify students with an exam score of at least 70 using the variables available in the dataset?

## Objectives

- Explore distributions, missing values, and differences between classes.
- Compare classifiers on the training set.
- Evaluate one random forest experiment on the test set.

## Data source

The notebook uses `StudentPerformanceFactors.csv`, identified in the repository as [Student Performance Factors](https://www.kaggle.com/datasets/lainguyn123/student-performance-factors). The CSV version included with the notebook has **6,607 records** and 19 predictors before preprocessing. The exam score defines the target.

## Exploratory analysis

The notebook visualizes distributions, missing values, and comparisons by passing status. The distributions compared include study hours, sleep duration, and attendance.

## Methodology

The notebook reserves 20% of the data for testing with `random_state=42`. Preprocessing includes categorical imputation, encoding, and numeric scaling. The classification target is binary:

```text
Pass = 1 if Exam_Score ≥ 70; otherwise, 0.
```

## Statistical modeling

The experiment compares logistic regression, random forest, XGBoost, and other classifiers. The notebook also documents subsequent random forest tuning. This page’s chart refers only to the **first random forest evaluated on the test set**, with 100 trees.

## Results

The first random forest achieved **90.70% accuracy**, **72.70% recall** for the passing class, and a **ROC AUC of 0.9586** on the test set. These numbers come from saved outputs in the [versioned notebook](https://github.com/Geovani-Cp/Prever_Aprovacao/blob/25fe32ec9df8de8aac432f93f29d8d88920f1aee/archive%281%29/DESEMPENHO_ALUNO.ipynb). The approximate figures in the README were not used for this experiment.

## Original visualizations

In addition to the metrics shown above, the notebook includes the confusion matrix and ROC curve in the random forest evaluation section.

## Limitations

The test set comes from the same CSV and does not validate performance in other schools or time periods. Accuracy alone hides differences between classes. Preprocessing was fitted on the training set before cross-validation; fitting it separately within each fold would make that comparison more rigorous. The first forest does not set its own `random_state`, so rerunning it may produce different results.

## Conclusions

The gap between accuracy and recall illustrates why per-class metrics matter. These results describe an experiment on the dataset used in the notebook.

## Next steps

Fix all model seeds, fit preprocessing within each fold, and assess performance by class and subgroup before considering use outside the study.
