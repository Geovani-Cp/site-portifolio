# Manutenção e validação

## Editar um estudo

1. Localize o par em [pt-BR](../src/content/projects/pt-BR/) e [en](../src/content/projects/en/). Atualize os arquivos existentes ou, para um projeto novo, copie um par e use uma nova `translationKey` comum. Preserve os `slug` já divulgados.
2. Confira os [campos da coleção](../src/content.config.ts). Mantenha `order`, `featured` e `draft` equivalentes. Projetos entram no build por padrão: use `draft: true` nos dois arquivos enquanto precisar excluí-los.
3. Compare resumo, corpo e gráfico com as [fontes versionadas](contexto-ia.md), sem executar scripts ou notebooks. Registre a versão e os limites da comparação. Traduza rótulos e legendas, mantendo amostra, unidades e valores. Em `figure`, `format: percent` usa frações: `0.265` representa 26,5%.

## Validar a prévia de `01622e0`

Na raiz, com Node 24.24.0 e as dependências instaladas conforme o [README](../README.md), execute:

```bash
npm run check
PAGES_SITE=https://geovani-cp.github.io PAGES_BASE=/site-portifolio npm run build
PAGES_SITE=https://geovani-cp.github.io PAGES_BASE=/site-portifolio npm run preview -- --host 127.0.0.1
```

Use a origem local indicada pelo Astro com o prefixo `/site-portifolio`. Para encerrar a prévia em segundo plano, rode `npm run preview -- stop`. Para revisar em desenvolvimento, rode `npm run dev -- --host 127.0.0.1` sem o prefixo. Para encerrar o servidor de desenvolvimento em segundo plano, use `npm run dev -- stop`.

| Estudo | PT-BR | EN |
| --- | --- | --- |
| Futebol | `/projetos/analise-futebol/` | `/en/projects/football-analytics/` |
| B3 | `/projetos/risco-retorno-b3/` | `/en/projects/b3-risk-return/` |

- Confirme HTTP 200 nas quatro rotas e troque de idioma nos dois sentidos. O destino deve ser o mesmo estudo, não o catálogo.
- No Chromium, a 320 e 1280 px, confira as 16 páginas sem rolagem horizontal da página. Cada home e cada catálogo de projetos sem filtro deve mostrar cinco cartões distintos. Confira também os links e recursos sob o subcaminho.
- Revise `git status --short` e o diff, incluindo arquivos novos. Execute `git diff --check` e, após preparar os arquivos, `git diff --cached --check`. Peça revisão independente do conjunto.

## Antes de enviar

Mostre a prévia, informe o que foi testado e registre pendências no [histórico](../ROADMAP.md). Aguarde autorização explícita para o push e para o deploy manual. Siga o [procedimento do Pages](../README.md#publicar-no-github-pages) apenas para as ações autorizadas. Após publicar, confira as URLs do sitemap no site público e atualize o [contexto](contexto-ia.md) com o commit e a execução confirmados.
