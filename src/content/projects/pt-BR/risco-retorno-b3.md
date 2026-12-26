---
locale: pt-BR
translationKey: risco-retorno-b3
slug: risco-retorno-b3
title: Risco e retorno de ações da B3
area: Finanças Quantitativas
summary: A volatilidade da carteira com pesos iguais ficou abaixo da média das quatro ações, mas acima da volatilidade de ITUB4.
technologies: [R, tidyverse, Quarto, ggplot2]
repository: https://github.com/Geovani-Cp/analise-risco-retorno-b3
order: 4
featured: true
figure:
  title: Volatilidade anualizada da carteira e dos ativos
  caption: A conclusão do relatório informa valores individuais para três das quatro ações. VALE3 integra a carteira, mas não tem volatilidade exata publicada na conclusão. Dados sem nova execução.
  source: https://github.com/Geovani-Cp/analise-risco-retorno-b3/blob/2e468f78876e10b9a7c159ae1387120d9b56bacb/relatorio.qmd
  format: percent
  values:
    - { label: ITUB4, value: 0.237 }
    - { label: Carteira, value: 0.265 }
    - { label: PETR4, value: 0.314 }
    - { label: MGLU3, value: 0.719 }
---

## Pergunta de pesquisa

Dividir o capital igualmente entre PETR4, VALE3, ITUB4 e MGLU3 reduz a volatilidade em relação à média dos ativos? E em relação à ação menos volátil?

## Dados e metodologia

O estudo usa preços de fechamento ajustados e prevê uma consulta de cinco anos à brapi quando não há dados salvos. Para cada ação, calcula o retorno logarítmico entre pregões consecutivos. A média diária multiplicada por 252 estima o retorno logarítmico anualizado. O desvio padrão diário multiplicado pela raiz de 252 mede a volatilidade anualizada.

Nas datas com dados para as quatro ações, o estudo calcula as correlações e usa a média dos quatro retornos logarítmicos diários como aproximação para uma carteira com peso de 25% por ativo.

## Resultados e limitações

O relatório indica **volatilidade de 26,5% para a carteira**, abaixo da média individual de cerca de 39%, mas acima dos 23,7% de ITUB4. Assim, a resposta depende da referência escolhida.

PETR4 teve o maior retorno logarítmico anualizado (38,1%), seguida por ITUB4 (22,7%) e VALE3 (4,7%). O retorno logarítmico anualizado de MGLU3 (−53,2%) reduziu a média dos quatro retornos para cerca de 3,1%.

Essa média não equivale ao retorno composto de uma carteira real. O relatório não fixa as datas da janela de cinco anos, e a comparação histórica não garante o mesmo resultado em outros períodos.
