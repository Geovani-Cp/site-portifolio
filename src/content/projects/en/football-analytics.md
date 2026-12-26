---
locale: en
translationKey: analise-futebol
slug: football-analytics
title: Predicting home wins in Scottish football
area: Sports Statistics
summary: A comparison of predictive models, market odds and the historical home win rate in Scotland’s top division.
technologies: [Python, Elo, Logistic regression, XGBoost]
repository: https://github.com/Geovani-Cp/predicao-vitoria-mandante
order: 3
featured: true
figure:
  title: ROC AUC across 251 chronological test matches
  caption: Higher AUC means better discrimination between home wins and other outcomes. Values come from the README, without rerunning the analysis.
  source: https://github.com/Geovani-Cp/predicao-vitoria-mandante/blob/2e4e2ce92f8f2e7515e46e11128c2d7f549d688e/README.md
  format: decimal
  values:
    - { label: Average market odds, value: 0.7405 }
    - { label: Elo-only logistic regression, value: 0.7259 }
    - { label: Training win rate, value: 0.5000 }
---

## Research question

Before kickoff, how much does the difference in team strength help estimate the probability of a home win? The study compares models against two benchmarks: the home win rate in training and the probabilities implied by average market odds.

## Data and methodology

The [Football-Data](https://www.football-data.co.uk/data.php) sample covers 1,245 matches from 2021/22 through a partial 2026/27 season. Home wins form the positive class. Draws and away wins form the negative class.

The first 994 matches formed the training set and the next 251 the test set, keeping matches on the same day together. The simplest logistic regression uses only the home team’s pre-match Elo rating minus the away team’s. Elo ratings incorporate earlier results during testing, so predictions are made one match at a time.

To estimate the market probability, the study divides the reciprocal of the average home win odds by the sum of the reciprocals of the average odds for all three outcomes.

## Results and limitations

The README reports that **Elo-only logistic regression** had the highest AUC (0.7259) and the lowest Brier score (0.2097) and log loss (0.6072) among the trained models. The training home win rate, a constant prediction for every match, had an AUC of 0.5000, a Brier score of 0.2494 and a log loss of 0.6919.

**Average market odds** outperformed all models on all three metrics: AUC of 0.7405, Brier score of 0.2063 and log loss of 0.5989. AUC measures how well predictions rank matches, while Brier score and log loss penalize errors in predicted probabilities.

Differences in these metrics are descriptive. The dataset does not record when odds were collected, so their availability at the exact time of each prediction cannot be verified.
