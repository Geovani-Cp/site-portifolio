# Contexto para retomar o portfólio

## Qual versão estou vendo?

| Referência | Projetos por idioma | URLs HTML | Estado |
| --- | ---: | ---: | --- |
| [Publicação inicial](https://github.com/Geovani-Cp/site-portifolio/actions/runs/51851370315) `346cde3` | 4 | 14 | Validada no [GitHub Pages](https://geovani-cp.github.io/site-portifolio/) |
| Base local `01622e0` | 5 | 16 | Prévia para revisão; envio e publicação aguardam autorização |

Compare `git status --short` e `git log -1 --oneline` com o último deploy bem-sucedido em Actions. O commit local e a ponta de `main` não comprovam o que está no ar. No código, “publicado” significa apenas que a entrada não é rascunho e entra no build.

Na prévia, cada idioma tem uma home, dois catálogos e cinco estudos: varejo, aprovação, futebol, B3 e assistente econômico. Futebol substitui a descrição genérica nas mesmas URLs; B3 é o único projeto novo. O assistente segue em desenvolvimento.

## Evidências editoriais

As métricas foram consultadas, não reproduzidas. Os links em `figure.source` fixam a versão usada em cada gráfico.

- **Futebol:** o [README em `2e4e2ce`](https://github.com/Geovani-Cp/predicao-vitoria-mandante/blob/2e4e2ce92f8f2e7515e46e11128c2d7f549d688e/README.md) compara 251 jogos de teste. A logística só com Elo liderou os modelos treinados, mas ficou atrás das odds médias. O horário de coleta das odds é desconhecido.
- **B3:** o [relatório em `2e468f7`](https://github.com/Geovani-Cp/analise-risco-retorno-b3/blob/2e468f78876e10b9a7c159ae1387120d9b56bacb/relatorio.qmd) menciona cinco ativos no objetivo. Use os quatro do código e da conclusão. VALE3 entra na carteira, mas a conclusão não informa sua volatilidade exata. A média dos retornos logarítmicos não é o retorno composto da carteira.
- **Varejo e aprovação:** consulte as fontes da Fase 5 no [histórico](../ROADMAP.md). Para aprovação, prevalecem as saídas salvas no notebook, não as aproximações do README.

Para revisar a prévia ou atualizar uma fonte, siga a [manutenção](manutencao.md).
