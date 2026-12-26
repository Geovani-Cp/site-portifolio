# Roadmap — Portfólio de Geovani Carvalho

Cada fase termina com uma revisão dos entregáveis e aguarda aprovação antes da próxima. As decisões iniciais, os wireframes e os riscos estão em [docs/arquitetura.md](docs/arquitetura.md).

| Fase | Status | Entrega | Critério de aceite |
| --- | --- | --- | --- |
| 0 — Planejamento | Aprovada | Diagnóstico local, referências, arquitetura, wireframes, tokens e riscos. | Revisar o plano e aprovar o início da configuração. |
| 1 — Configuração | Aprovada | Ajustar a versão de Node usada pelo projeto, configurar Astro estático, TypeScript estrito, Tailwind via Vite, lockfile, fontes locais e base de i18n. | Instalação reproduzível; `astro check`, build e prévia local funcionando. |
| 2 — Design System | Aprovada | Aplicar tokens, tipografia, componentes básicos e persistência do tema. | Contraste e foco verificados nos dois temas; preferência mantida ao recarregar, sem flash perceptível. |
| 3 — Layout | Aprovada | Sidebar sticky, navegação compacta, seção ativa e estrutura responsiva. | Âncoras com e sem JavaScript, foco e destaque ao rolar; sem overflow horizontal da página em telas estreitas. |
| 4 — Página inicial | Aprovada | Apresentação, projetos em destaque, formação, competências comprovadas e contato. Experiência e artigos entram ao haver conteúdo confirmado. | Informações verificadas, links válidos e seções visíveis coerentes com a navegação. |
| 5 — Projetos | Aprovada | Coleção de projetos, catálogo com filtro por categoria e páginas de estudo de caso. | Adicionar um arquivo gera sua página; filtro acessível; afirmações e figuras têm fonte rastreável. |
| 6 — Artigos | Aprovada | Coleção, listagem e páginas em Markdown/MDX, com tabelas, fórmulas e código. | Build renderiza amostras com fórmulas e código; apenas conteúdo aprovado aparece no site. |
| 7 — Internacionalização | Aprovada | Ativar navegação PT/EN e publicar traduções disponíveis. | Validar links recíprocos, idioma do documento, URLs alternativas e comportamento quando não há tradução. |
| 8 — Qualidade | Aprovada | Revisar WCAG 2.2 AA, SEO e desempenho; rodar testes em prévia estática. | Verificar teclado, leitor de tela, zoom, contraste, movimento reduzido e links; medir Lighthouse mobile/desktop nas páginas principais, com meta acima de 95 nas quatro categorias. |
| 9 — Deploy | Publicado e validado | GitHub Actions, GitHub Pages e README de atualização do conteúdo. | Validar em produção URLs profundas, assets, metadados e sitemap; realizar push e publicação apenas com autorização. |

## Registro da Fase 0

- Ambiente Linux: Node.js `22.23.2`, npm `10.9.8`, Git `2.43.0`; `gh` ausente e dispensável.
- Repositório Git existente, em `master`, sem commits nem remotos. `.gitignore` e `.eslintrc.cjs` são preexistentes; este último configura React/React Refresh e fica fora da configuração inicial do Astro até eventual revisão autorizada.
- Foram consultadas referências e versões públicas, e calculados contrastes de pares da paleta. Ainda não há aplicação para executar build, testes de navegação ou Lighthouse.

## Registro da Fase 1

- Node `24.24.0` registrado em `.nvmrc`; validação com npm `11.21.3`. A distribuição oficial do Node foi verificada por SHA-256 e usada em diretório temporário, sem substituir o Node padrão do ambiente.
- Astro `7.5.1` configurado para gerar HTML estático; TypeScript `6.0.3` em modo estrito com `@astrojs/check` `0.9.12`; Tailwind `4.3.5` via Vite. `.gitignore` agora cobre os arquivos gerados pelo Astro e variáveis locais. A configuração ESLint preexistente foi preservada.
- `src/i18n/config.ts` concentra os idiomas do site; `pt-BR` fica na raiz, com `/en/` reservado para conteúdo em inglês. A única rota atual é a página de validação em português.
- Validação: `npm ci`, `npm run check` (sem erros, avisos ou sugestões) e `npm run build` passaram. A prévia serviu a página `pt-BR`, o CSS do Tailwind, os dois WOFF2 e as licenças. As fontes incluem cobertura de português e inglês.
- O `npm audit` reportou quatro entradas moderadas ligadas à mesma cadeia `astro → svgo → css-select/css-what`, sem atualização corretiva dentro das faixas declaradas pelos pacotes. Reavaliar quando houver atualização compatível e antes do deploy.

## Registro da Fase 2

- `src/styles/global.css` centraliza cores, tipografia, espaçamento, raios e duração de interação em variáveis CSS integradas ao Tailwind. `Button`, `Tag` e `ThemeToggle` foram aplicados na página de validação.
- `BaseLayout` lê a preferência de tema no `<head>` antes da pintura. O botão usa nome estável e `aria-pressed`; seu indicador muda de posição, além da cor. Sem JavaScript, a página mantém o tema escuro e o botão fica oculto; com armazenamento bloqueado, o botão funciona durante a visita à página.
- Validação: `npm run check` passou sem diagnósticos e `npm run build` gerou a página estática. Em Chromium, foram verificados os pares de contraste usados, foco nos dois temas, controle por teclado, persistência e restauração antes do `first-paint` registrado, movimento reduzido, largura de 320 px e comportamento sem JavaScript ou acesso ao armazenamento.
- A revisão completa de acessibilidade permanece na Fase 8.

## Registro da Fase 3

- `PortfolioLayout`, `ProfileSidebar` e `SectionNav` implementam a página em duas colunas a partir de `56rem` de largura e o menu expansível nativo em uma coluna abaixo desse ponto. O modo sticky é desativado em janelas baixas ou quando o conteúdo da barra não cabe na altura disponível.
- Os links de navegação usam a mesma lista de seções nas duas variantes. O destaque acompanha a rolagem com `aria-current="location"`, sem mover o foco ou escrever no histórico. A página tem link para pular direto ao conteúdo e rolagem suave somente quando o usuário permite movimento.
- A home contém quatro seções de validação com informações fornecidas por Geovani: Sobre mim, Projetos, Formação e Contato. Tema e GitHub estão acessíveis tanto no desktop quanto no mobile. O seletor de idioma e o link de currículo aguardam, respectivamente, a tradução e o documento.
- `npm run check` e `npm run build` passaram. Em Chromium, foram verificados: duas colunas no desktop e uma a 320 px sem rolagem horizontal; posição sticky e retorno ao fluxo em janela baixa; navegação por teclado e âncoras com JavaScript desativado; restauração de âncora, seção ativa e preservação de foco e histórico ao rolar; acesso ao tema no celular e respeito a `prefers-reduced-motion`.

## Registro da Fase 4

- A home apresenta Sobre mim, Projetos em destaque, Formação acadêmica, Competências técnicas e Contato. As competências apontam para trabalhos documentados, e a formação usa apenas as informações fornecidas. O perfil do GitHub é o canal de contato disponível.
- Os quatro destaques usam `ProjectCard` e dados estruturados em `src/data/featured-projects.ts`. Os READMEs de [Varejo de Mato Grosso](https://github.com/Geovani-Cp/mineracao-de-dados-varejo-mt) e [Predição de aprovação](https://github.com/Geovani-Cp/Prever_Aprovacao) fundamentam os respectivos resumos. O assistente está marcado como em desenvolvimento, com tecnologias planejadas. Experiência, artigos recentes e currículo ficam fora da navegação até existir material para publicar.
- `npm run check` e `npm run build` passaram. A prévia foi validada em Chromium: cinco seções correspondentes à navegação, quatro cards, links internos e destinos públicos do GitHub, estado do assistente, foco ao seguir uma referência de competência, persistência do tema e largura de 320 px sem rolagem horizontal.

## Registro da Fase 5

- A coleção `projects` em `src/content.config.ts` alimenta a home, o catálogo `/projetos/` e as quatro páginas estáticas em `/projetos/<slug>/`. O catálogo permite filtrar por área com teclado e anuncia a contagem; sem JavaScript, exibe todos os projetos.
- Os estudos de varejo e de aprovação trazem gráficos próprios com números e links para as fontes versionadas. O varejo usa o CSV de métricas e o relatório no commit `36c26fdd0d565ca6f9b7dc956224fc969cf894a1`. A aprovação usa as saídas salvas no notebook do commit `25fe32ec9df8de8aac432f93f29d8d88920f1aee`, divergentes dos valores aproximados do README. Os modelos não foram reexecutados nesta fase.
- Futebol e assistente econômico têm páginas de escopo com perguntas propostas, limites da documentação e próximos passos. O assistente permanece marcado como em desenvolvimento. Não foram incorporados arquivos de dados individuais ou figuras dos repositórios externos.
- `npm run check` e `npm run build` passaram. Em Chromium, foram validados catálogo, filtro por teclado, quatro rotas, sumários, gráficos, tabela, código, largura de 320 px e navegação sem JavaScript. Em uma cópia isolada, um novo Markdown gerou a rota e entrou nas listagens; um rascunho ficou ausente. A cópia também confirmou links com `base: '/site-portifolio/'`.

## Registro da Fase 6

- A coleção `articles` aceita `.md` e `.mdx`. `/artigos/` tem link no menu lateral e mostra um estado vazio enquanto não há material aprovado. Quando houver publicações, a home mostra até três artigos recentes. A data é obrigatória para publicar, e novas entradas são rascunhos por padrão.
- `@astrojs/mdx` `8.2.0` e `@astrojs/markdown-satteri` `0.5.0` usam o mesmo processador com `satteri-katex` `0.3.1`, que resolve KaTeX `0.19.1`. Fórmulas são convertidas em MathML no build; o navegador não carrega JavaScript, fontes ou CSS extras de matemática. O pacote MDX acrescentou uma entrada moderada no `npm audit` pela cadeia do Astro/SVGO já registrada.
- `npm run check` e `npm run build` passaram. O build emite avisos esperados porque não há arquivos de artigos. Em uma cópia isolada, foram validados Markdown e MDX com fórmulas inline e em bloco, componente Astro, tabela, realce de código, datas, listagem em ordem decrescente, subcaminho e rascunho sem rota. Em Chromium, o fluxo de leitura, as fórmulas e o foco do link de salto funcionaram sem JavaScript e sem rolagem horizontal a 320 px. Os arquivos de teste ficaram fora do projeto.

## Registro da Fase 7

- Português brasileiro permanece na raiz, sem redirecionar pelo idioma do navegador. A home, os catálogos de projetos e artigos e os quatro estudos de caso existem também em inglês, sob `/en/`. O seletor PT/EN usa links nativos, com rótulos acessíveis nos próprios idiomas, e está disponível no desktop e no celular.
- `src/i18n/` centraliza textos e mapa de URLs; `src/views/` reaproveita a apresentação entre rotas. Páginas de conteúdo encontram a tradução por `translationKey`, mesmo com slugs diferentes. Se faltar tradução publicada, o seletor explica e direciona ao catálogo do idioma escolhido. `hreflang` só aponta a versões publicadas e usa URLs absolutas quando `site` é configurado.
- `npm run check` e `npm run build` passaram; o build gera 14 páginas. Em Chromium, foram validados os sete pares de rotas, `lang`, links recíprocos, tema, filtro em inglês, troca sem JavaScript e largura de 320 px. Um build isolado validou fallback nos dois sentidos, exclusão de tradução em rascunho, separação de artigos por idioma e alternates absolutos sob subcaminho.

## Registro da Fase 8

- Adicionados favicon, imagem social de 1200 × 630, Open Graph, canonical, `robots.txt` e sitemap com `@astrojs/sitemap` `3.7.8`. Um build isolado com domínio de teste e subcaminho confirmou as 14 URLs e os metadados absolutos. O build sem `site` mantém o seletor de idiomas funcional, mas omite canonical, URLs Open Graph absolutas, `hreflang` no `<head>` e sitemap até que o endereço oficial seja definido.
- A primeira auditoria detectou um 404 do favicon, `hreflang` relativo na prévia e deslocamento do conteúdo enquanto o seletor de tema aparecia. A revisão passou a reservar espaço para o seletor antes de ativá-lo e pré-carregar somente a Geist Sans, usada no conteúdo inicial.
- `npm run check` passou sem diagnósticos e `npm run build` gerou 14 páginas. Axe-core `4.14.1` não detectou violações nos 56 cenários verificados (14 páginas × 2 larguras × 2 temas, com regras WCAG e boas práticas). Também foram testados teclado, foco, filtros, movimento reduzido e navegação sem JavaScript. No Chrome com zoom real de 200% e 400%, a home não apresentou transbordamento horizontal. Em uma sessão isolada, o Orca `46.1` gerou anúncios para o link de salto, a região principal, os títulos e um link de projeto; foi conferida a saída textual do sintetizador. Os testes amostrais não equivalem a uma certificação WCAG.
- As 14 páginas, os destinos dos links internos e suas âncoras, e os 10 destinos externos distintos foram verificados. A referência do Kaggle respondeu a `GET` e o conteúdo abriu normalmente.

### Lighthouse antes da publicação

Lighthouse `13.8.0` com Chrome `159`, em uma cópia local do build estático com `site` de teste. As pontuações estão na ordem **desempenho / acessibilidade / boas práticas / SEO**.

| Página | Mobile | Desktop |
| --- | --- | --- |
| Início PT | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Catálogo de projetos PT | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Estudo de varejo PT | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Lista de artigos PT | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Início EN | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |

LCP máximo da amostra: 0,83 s no mobile e 0,22 s no desktop, com CLS 0 nas dez medições. São resultados de laboratório, a confirmar após a publicação.

## Registro da Fase 9

- `.github/workflows/pages.yml` prepara a publicação manual na branch padrão. Ele usa o Node de `.nvmrc`, `npm ci`, checagem de tipos, build estático e o ambiente `github-pages`. As ações oficiais foram fixadas por commit. Somente o job de publicação tem permissões de escrita no Pages.
- `PAGES_SITE` e `PAGES_BASE` recebem a origem e o subcaminho de `actions/configure-pages`; a configuração também funciona localmente sem essas variáveis. O [README](README.md) descreve atualização de conteúdo, validação e operação do workflow.
- O workflow passou no `actionlint` `1.7.12`. Em uma cópia isolada, instalação pelo lockfile e checagem passaram; os builds para raiz e subcaminho geraram 14 páginas cada, com canonical, `hreflang`, sitemap, fontes e imagens válidos. O Chromium confirmou navegação PT/EN, carregamento de página profunda e assets em ambos os formatos.
- Repositório público [Geovani-Cp/site-portifolio](https://github.com/Geovani-Cp/site-portifolio) confirmado, com branch padrão `main`. Envio e publicação autorizados, acesso Git por SSH verificado.
- [Publicação inicial](https://github.com/Geovani-Cp/site-portifolio/actions/runs/51851370315) concluída com sucesso para `346cde3`. No [site público](https://geovani-cp.github.io/site-portifolio/), as 14 URLs do sitemap responderam HTTP 200, com canonical correto e referências `hreflang` PT/EN. Também foram verificados o índice do sitemap e cinco recursos, incluindo a imagem social e `robots.txt`.

## 25/12/2026 — Prévia local após a publicação inicial

- `01622e0`: futebol passou de descrição de escopo a estudo nas rotas existentes. B3 entrou como quinto projeto em PT e EN. A publicação inicial da Fase 9 tinha quatro projetos e 14 URLs; a prévia tem cinco e 16.
- Validações locais registradas: `npm run check` sem erros e build para `/site-portifolio`. No Chromium, foram verificadas todas as páginas a 320 e 1280 px, cinco cartões distintos nas duas homes e nos dois catálogos de projetos e os links de idioma de futebol e B3.
- As [métricas dos estudos](docs/contexto-ia.md) foram consultadas, não reproduzidas. As auditorias da Fase 8 se referem às 14 páginas daquela fase.
- Próximo passo: [revisar a prévia](docs/manutencao.md) e obter nova autorização antes de enviar ou publicar.
