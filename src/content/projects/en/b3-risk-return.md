---
locale: en
translationKey: risco-retorno-b3
slug: b3-risk-return
title: Risk and return of stocks on Brazil’s B3 exchange
area: Quantitative Finance
summary: Volatility of the equal-weight portfolio was below the average for the four stocks but above ITUB4’s volatility.
technologies: [R, tidyverse, Quarto, ggplot2]
repository: https://github.com/Geovani-Cp/analise-risco-retorno-b3
order: 4
featured: true
figure:
  title: Annualized volatility of the portfolio and individual stocks
  caption: The report’s conclusion gives individual volatility figures for three of the four stocks. VALE3 is part of the portfolio, but the conclusion gives no exact volatility for it. The analysis was not rerun.
  source: https://github.com/Geovani-Cp/analise-risco-retorno-b3/blob/2e468f78876e10b9a7c159ae1387120d9b56bacb/relatorio.qmd
  format: percent
  values:
    - { label: ITUB4, value: 0.237 }
    - { label: Portfolio, value: 0.265 }
    - { label: PETR4, value: 0.314 }
    - { label: MGLU3, value: 0.719 }
---

## Research question

Does splitting capital equally among PETR4, VALE3, ITUB4 and MGLU3 reduce volatility relative to the average of the individual stocks? How does the portfolio compare with the least volatile stock?

## Data and methodology

The study uses adjusted closing prices and requests five years of data from brapi when no saved data are available. For each stock, it calculates log returns between consecutive trading days. The daily mean multiplied by 252 estimates annualized log return. The daily standard deviation multiplied by the square root of 252 measures annualized volatility.

On dates with data for all four stocks, the study calculates correlations and uses the mean of the four daily log returns as a proxy for a portfolio with a 25% weight in each stock.

## Results and limitations

The report puts **portfolio volatility at 26.5%**, below the average individual volatility of about 39% but above ITUB4’s 23.7%. The answer therefore depends on the benchmark.

PETR4 had the highest annualized log return (38.1%), followed by ITUB4 (22.7%) and VALE3 (4.7%). MGLU3’s annualized log return (−53.2%) brought the average of the four returns down to about 3.1%.

This average is not the compounded return of an actual portfolio. The report does not specify fixed dates for the five-year window, and the historical comparison does not guarantee similar results in other periods.
