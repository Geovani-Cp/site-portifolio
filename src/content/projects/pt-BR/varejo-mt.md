---
locale: pt-BR
translationKey: varejo-mt
slug: varejo-mt
title: Mineração de dados do varejo em Mato Grosso
area: Estatística Aplicada · Inteligência de Mercado
summary: Análise de 279.623 estabelecimentos do varejo mato-grossense no recorte do CNPJ de novembro de 2026, com comparações por município, situação cadastral e classe CNAE.
technologies: [R, SQL, DuckDB, Modelagem estatística, Visualização de dados]
repository: https://github.com/Geovani-Cp/mineracao-de-dados-varejo-mt
order: 1
featured: true
figure:
  title: Discriminação dos modelos no conjunto de teste
  caption: "AUC-ROC em escala de 0 a 1, com BAIXADA como classe positiva. Teste com 55.925 estabelecimentos. O modelo de referência prevê a classe majoritária; AUC de 0,5 indica ausência de discriminação."
  source: https://github.com/Geovani-Cp/mineracao-de-dados-varejo-mt/blob/36c26fdd0d565ca6f9b7dc956224fc969cf894a1/resultados-referencia/metricas.csv
  format: decimal
  values:
    - { label: Modelo de referência, value: 0.5 }
    - { label: Regressão logística, value: 0.8399592623683293 }
    - { label: Floresta aleatória, value: 0.8633924597662322 }
---

## Contexto

Em uma fotografia cadastral do varejo, a composição por idade e atividade pode variar bastante entre segmentos. Uma proporção bruta de estabelecimentos ativos nem sempre conta a mesma história quando as classes são comparadas sob uma estrutura etária comum.

## Pergunta de pesquisa

Como a situação cadastral varia entre classes CNAE no recorte do varejo de Mato Grosso, e como a comparação muda após a padronização por idade?

## Objetivos

- Descrever o recorte por município, situação cadastral e classe CNAE.
- Comparar proporções brutas e padronizadas por idade.
- Avaliar a discriminação da situação observada no recorte com uma referência, regressão logística e floresta aleatória.

## Fonte dos dados

O estudo usa o cadastro do CNPJ de novembro de 2026. A unidade de análise é o **estabelecimento**. O recorte reúne **279.623 estabelecimentos ativos ou baixados**, **264.923 empresas** e **35 classes CNAE**. A [preparação em SQL](https://github.com/Geovani-Cp/mineracao-de-dados-varejo-mt/blob/36c26fdd0d565ca6f9b7dc956224fc969cf894a1/consultas-etapa1.sql) documenta a junção das tabelas e as consultas de conferência.

## Análise exploratória

| Situação cadastral | Registros | Proporção | Idade mediana |
| --- | ---: | ---: | ---: |
| Ativa | 102.395 | 36,62% | 4 anos |
| Baixada | 177.228 | 63,38% | 16 anos |

A diferença de idade motivou a comparação por faixa etária. As proporções da tabela descrevem o cadastro observado na data de referência.

## Metodologia

As proporções de ativos foram padronizadas diretamente com os pesos da distribuição etária do recorte inteiro. As faixas usadas foram 0–2, 3–5, 6–10, 11–20 e 21 anos ou mais. O [ranking versionado](https://github.com/Geovani-Cp/mineracao-de-dados-varejo-mt/blob/36c26fdd0d565ca6f9b7dc956224fc969cf894a1/resultados-referencia/ranking.csv) registra também indicadores de suporte.

## Modelagem estatística

A etapa preditiva compara a classe majoritária, a regressão logística e a floresta aleatória. O conjunto de teste contém **55.925 estabelecimentos**, com BAIXADA como classe positiva. As acurácias publicadas usam limiar de **0,5**; a AUC-ROC resume a discriminação sem fixar esse limiar.

## Resultados

- Combustíveis para veículos passou de **32,06%** de ativos na comparação bruta para **57,78%** na padronizada, da 28ª para a 3ª posição.
- No teste, a floresta obteve **78,49%** de acurácia, contra **76,74%** para a regressão logística. O intervalo de confiança de 95%, agrupado por empresa, para o ganho de acurácia foi de **1,48 a 2,01 pontos percentuais**.

O [relatório versionado](https://github.com/Geovani-Cp/mineracao-de-dados-varejo-mt/blob/36c26fdd0d565ca6f9b7dc956224fc969cf894a1/README.md) documenta denominadores, comparações e resultados.

## Visualizações originais

O gráfico de AUC acima usa os valores do CSV de referência. O repositório disponibiliza a [figura original de proporções brutas e padronizadas](https://github.com/Geovani-Cp/mineracao-de-dados-varejo-mt/blob/36c26fdd0d565ca6f9b7dc956224fc969cf894a1/resultados-referencia/figuras/05-bruta-e-padronizada.png), que mostra a mudança de posição entre classes.

## Limitações

O recorte é transversal e inclui apenas estabelecimentos observados como ativos ou baixados. O ajuste pode extrapolar para perfis com pouco suporte. As comparações não estimam causalidade, sobrevivência ou rentabilidade; a situação cadastral observada não é uma previsão prospectiva de encerramento.

## Conclusões

A composição etária afeta a posição relativa de segmentos no ranking. No teste documentado, a floresta discriminou melhor a situação cadastral observada que a regressão logística.

## Próximos passos

Uma extensão possível é aplicar o mesmo protocolo a outra data de referência e verificar a estabilidade das estimativas e o suporte das classes por faixa etária.
