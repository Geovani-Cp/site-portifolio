---
locale: pt-BR
translationKey: predicao-aprovacao
slug: predicao-aprovacao
title: Predição de aprovação de alunos
area: Machine Learning · Educação
summary: Comparação de classificadores para prever aprovação a partir de fatores acadêmicos, comportamentais e socioeconômicos.
technologies: [Python, Pandas, Scikit-learn, XGBoost, Modelos de classificação]
repository: https://github.com/Geovani-Cp/Prever_Aprovacao
order: 2
featured: true
figure:
  title: Desempenho da primeira floresta aleatória no teste
  caption: "Aprovado é a classe positiva. As barras usam escala de 0% a 100%; precisão, sensibilidade e F1 descrevem a classe positiva. Valores extraídos das saídas salvas do notebook, sem nova execução."
  source: https://github.com/Geovani-Cp/Prever_Aprovacao/blob/25fe32ec9df8de8aac432f93f29d8d88920f1aee/archive%281%29/DESEMPENHO_ALUNO.ipynb
  format: percent
  values:
    - { label: Acurácia, value: 0.9069591527987897 }
    - { label: Precisão, value: 0.900355871886121 }
    - { label: Sensibilidade, value: 0.7270114942528736 }
    - { label: F1, value: 0.8044515103338633 }
---

## Contexto

O projeto explora classificação binária com variáveis como horas de estudo, frequência e notas anteriores. A aprovação é uma definição operacional do exercício, baseada na nota da prova.

## Pergunta de pesquisa

Quão bem os classificadores distinguem estudantes com nota de prova maior ou igual a 70 a partir das variáveis disponíveis no conjunto de dados?

## Objetivos

- Explorar distribuições, valores ausentes e diferenças entre as classes.
- Comparar classificadores no conjunto de treino.
- Avaliar um dos experimentos de floresta aleatória no conjunto de teste.

## Fonte dos dados

O notebook usa `StudentPerformanceFactors.csv`, identificado no repositório como [Student Performance Factors](https://www.kaggle.com/datasets/lainguyn123/student-performance-factors). A versão do CSV que acompanha o notebook tem **6.607 registros** e 19 colunas preditoras antes do pré-processamento. A nota da prova é usada para definir o alvo.

## Análise exploratória

O notebook visualiza distribuições, valores ausentes e comparações por classe de aprovação. Entre as distribuições comparadas estão horas de estudo, horas de sono e frequência.

## Metodologia

O notebook divide os dados em treino e teste, reservando 20% para teste com `random_state=42`. O pré-processamento inclui imputação de categorias, codificação de variáveis e padronização numérica. A classificação é feita sobre um alvo binário:

```text
Aprovado = 1 se Exam_Score ≥ 70; caso contrário, 0.
```

## Modelagem estatística

O experimento compara regressão logística, floresta aleatória, XGBoost e outros classificadores. O notebook também registra ajustes posteriores da floresta. O gráfico desta página se refere apenas à **primeira floresta avaliada no teste**, com 100 árvores.

## Resultados

A primeira floresta teve **90,70% de acurácia**, **72,70% de sensibilidade** para aprovados e **AUC-ROC de 0,9586** no teste. Esses números são das saídas gravadas no [notebook versionado](https://github.com/Geovani-Cp/Prever_Aprovacao/blob/25fe32ec9df8de8aac432f93f29d8d88920f1aee/archive%281%29/DESEMPENHO_ALUNO.ipynb). As cifras aproximadas do README não foram usadas para este experimento.

## Visualizações originais

Além das métricas representadas acima, o notebook contém a matriz de confusão e a curva ROC do experimento na seção de avaliação da floresta.

## Limitações

O conjunto de teste vem do mesmo CSV e não representa validação em outras escolas ou períodos. A acurácia isolada esconde diferenças de desempenho por classe. O pré-processamento foi ajustado no treino antes da validação cruzada dos classificadores; repetir o ajuste dentro de cada fold tornaria essa comparação mais rigorosa. A primeira floresta não fixa o próprio `random_state`; as saídas registradas não garantem resultados idênticos em outra execução.

## Conclusões

A diferença entre acurácia e sensibilidade mostra por que é importante examinar as métricas por classe. O resultado é uma avaliação experimental no conjunto utilizado.

## Próximos passos

Fixar as sementes de todos os modelos, aplicar o pré-processamento dentro dos folds e avaliar desempenho por classe e por subgrupo antes de considerar uso fora do estudo.
