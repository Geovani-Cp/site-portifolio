---
locale: pt-BR
translationKey: analise-futebol
slug: analise-futebol
title: Predição de vitória do mandante no futebol escocês
area: Estatística Esportiva
summary: Comparação entre modelos preditivos, odds de mercado e a frequência histórica de vitórias em casa na primeira divisão escocesa.
technologies: [Python, Elo, Regressão logística, XGBoost]
repository: https://github.com/Geovani-Cp/predicao-vitoria-mandante
order: 3
featured: true
figure:
  title: AUC ROC nos 251 jogos do teste cronológico
  caption: Quanto maior a AUC, melhor o método distingue vitórias do mandante dos demais resultados. Valores do README, sem nova execução.
  source: https://github.com/Geovani-Cp/predicao-vitoria-mandante/blob/2e4e2ce92f8f2e7515e46e11128c2d7f549d688e/README.md
  format: decimal
  values:
    - { label: Odds médias de mercado, value: 0.7405 }
    - { label: Logística só com Elo, value: 0.7259 }
    - { label: Frequência no treino, value: 0.5000 }
---

## Pergunta de pesquisa

Antes do início da partida, quanto a diferença de força entre as equipes ajuda a estimar a probabilidade de vitória do mandante? O estudo compara os modelos com duas referências: a frequência de vitórias em casa no treino e as probabilidades implícitas nas odds médias de mercado.

## Dados e metodologia

A base da [Football-Data](https://www.football-data.co.uk/data.php) reúne 1.245 partidas de 2021/22 a 2026/27, com a última temporada parcial. A classe positiva é a vitória do mandante. Empates e vitórias do visitante formam a classe negativa.

Os primeiros 994 jogos serviram para treino e os 251 seguintes para teste, sem dividir jogos do mesmo dia entre os blocos. A regressão logística mais simples usa apenas a diferença entre os ratings Elo pré-jogo do mandante e do visitante. O Elo incorpora resultados anteriores durante o teste, de modo que as previsões são feitas jogo a jogo.

Para estimar a probabilidade de mercado, o estudo divide o inverso da odd média de vitória do mandante pela soma dos inversos das odds médias dos três resultados possíveis.

## Resultados e limitações

Segundo o README, a **logística só com Elo** liderou os modelos treinados em AUC (0,7259) e apresentou os menores erros desse grupo em Brier (0,2097) e log loss (0,6072). A frequência no treino, constante para todos os jogos, teve AUC de 0,5000, Brier de 0,2494 e log loss de 0,6919.

As **odds médias** superaram todos os modelos nas três métricas: AUC de 0,7405, Brier de 0,2063 e log loss de 0,5989. Enquanto a AUC avalia a ordenação das partidas, Brier e log loss penalizam erros nas probabilidades estimadas.

As diferenças nessas métricas são descritivas. A base não registra quando as odds foram coletadas, o que impede confirmar se estavam disponíveis no momento exato de cada previsão.
