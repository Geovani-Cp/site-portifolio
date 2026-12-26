# Arquitetura do portfólio

Os wireframes e a estrutura prevista registram a proposta inicial. Para identificar a versão publicada, veja o [contexto](contexto-ia.md); para validar mudanças, siga a [manutenção](manutencao.md).

## Direção visual

- [Brittany Chiang](https://brittanychiang.com/): identidade e navegação à esquerda, leitura à direita e âncoras para seções.
- [Linear](https://linear.app/): acabamento de superfícies, bordas discretas e estados de interação consistentes.
- [Lee Robinson](https://leerob.com/): hierarquia tipográfica simples e listas editoriais com datas.
- [Cédric Scherer](https://www.cedricscherer.com/) e [Yan Holtz](https://www.yan-holtz.com/): figuras em destaque, trabalhos organizados por área e visualizações que ajudam a explicar os resultados.

O portfólio terá identidade editorial: títulos de projeto orientados pelo problema, metadados técnicos legíveis e espaço para figuras verificadas. A abertura usa nome, área e uma breve apresentação, sem fotografia. Cards podem ser apenas textuais quando não houver uma figura que acrescente informação.

### Desktop

```text
┌────────────────────────────┬──────────────────────────────────────────┐
│ IDENTIDADE E NAVEGAÇÃO     │ CONTEÚDO                                │
│ ~35% · sticky              │ ~65% · rolagem da página                 │
│                            │                                          │
│ Geovani Carvalho           │ Sobre mim                                │
│ Estatística & Ciência      │ Apresentação breve                       │
│ de Dados                   │                                          │
│ Breve descrição            │ Projetos em destaque                     │
│ Cuiabá, MT                 │ ┌──────────────────────────────────────┐ │
│                            │ │ Área · tecnologias                   │ │
│ ━ Sobre mim                │ │ Título → estudo de caso              │ │
│ ─ Projetos                 │ │ Resumo · figura real, se disponível  │ │
│ ─ Experiência*             │ └──────────────────────────────────────┘ │
│ ─ Formação                 │ Ver todos os projetos →                 │
│ ─ Competências*            │                                          │
│ ─ Artigos*                 │ Experiência* · Formação · Competências*  │
│ ─ Contato                  │ Artigos recentes* · Contato              │
│                            │                                          │
│ GitHub · Currículo*        │                                          │
│ PT / EN · Tema             │                                          │
└────────────────────────────┴──────────────────────────────────────────┘
```

### Mobile

```text
┌──────────────────────────────────┐
│ Geovani Carvalho   PT / EN  Tema │
│ Estatística & Ciência de Dados   │
│ Breve descrição · Cuiabá, MT     │
│ GitHub · Currículo*              │
│ Seções ▾                        │
├──────────────────────────────────┤
│ Sobre mim                        │
│ Apresentação breve               │
│                                  │
│ Projetos em destaque             │
│ ┌──────────────────────────────┐ │
│ │ Área · tecnologias           │ │
│ │ Título → estudo de caso      │ │
│ │ Resumo · figura, se houver   │ │
│ └──────────────────────────────┘ │
│ Ver todos os projetos →          │
│ Experiência*                     │
│ Formação · Competências*        │
│ Artigos recentes* · Contato      │
└──────────────────────────────────┘
```

`*` Aparece quando houver material aprovado. O GitHub informado já é um canal para a seção Contato. Os wireframes representam o estado-alvo; o seletor de idioma depende da disponibilidade do destino.

## Decisões técnicas

### Site estático e camadas

Astro gera o HTML no build. TypeScript em modo estrito ajuda a validar dados e contratos; Tailwind via plugin Vite cuida de estilos utilitários, usando variáveis CSS como fonte única dos tokens. Componentes `.astro` e scripts nativos pequenos bastam para a primeira versão. Ícones Lucide serão renderizados como SVG. Nenhum servidor ou API será necessário para visitar o site.

`pages/` define URLs e carrega os dados; `layouts/` organiza estrutura e metadados; `components/` compõe a interface; `content/` guarda textos e frontmatter; `data/` guarda informações verificadas que não precisam de página própria; `i18n/` guarda labels e resolução de rotas.

### Menu lateral e aprimoramento progressivo

`PortfolioLayout` usa CSS Grid com proporção aproximada de 35/65 a partir de `56rem` de largura. A página mantém uma única área de rolagem; a sidebar usa `position: sticky` a partir de `44rem` de altura, e um `ResizeObserver` desativa o sticky caso a barra fique mais alta do que o espaço disponível. Em telas estreitas, o conteúdo flui em uma coluna com `details`/`summary` nativos para “Seções” e os controles de preferência junto à apresentação.

Um único conjunto de dados alimenta os links das duas variantes de navegação, das quais apenas uma é exibida por vez. Na home, links nativos apontam para IDs estáveis. Para o pequeno conjunto de seções, a Fase 3 adotou um listener passivo com leituras agrupadas em `requestAnimationFrame`: a seção ativa é a última que cruzou a linha de referência; no fim da página, considera-se a última seção ou a âncora explícita impedida de atingir a linha por falta de espaço. O script atualiza `aria-current="location"` sem alterar foco, hash ou histórico. O link “Pular para o conteúdo” leva à área principal. Rolagem suave respeita a preferência de movimento, e as âncoras funcionam sem JavaScript. Quando houver páginas internas, seus links para seções devem apontar à home do idioma correspondente.

### Idiomas, URLs e SEO

Usar o roteamento i18n do Astro: `pt-BR` padrão na raiz e `en` sob `/en/`, sem redirecionamento por navegador. As rotas podem ter nomes traduzidos e compartilhar layouts; páginas internas e slugs são resolvidos por identificador, sem substituir strings da URL.

| Página | PT-BR | EN |
| --- | --- | --- |
| Início | `/` | `/en/` |
| Projetos e estudos | `/projetos/`, `/projetos/<slug>/` | `/en/projects/`, `/en/projects/<slug>/` |
| Artigos | `/artigos/`, `/artigos/<slug>/` | `/en/articles/`, `/en/articles/<slug>/` |

Sobre e Contato são seções da home. Não há rota de currículo. As rotas individuais dependem de entradas fora de rascunho.

O seletor PT/EN abre a página equivalente quando existir. Se faltar tradução publicada, uma nota visível informa que o link leva ao catálogo do outro idioma. Essas alternativas de navegação não entram nos `hreflang` da página. Na Fase 8, os metadados `hreflang` passaram a ser emitidos apenas quando `site` permite URLs absolutas. `getRelativeLocaleUrl()` preserva o `base` para todos os links de navegação.

`PageMetadata` gera canonical e os campos absolutos de Open Graph a partir do `site` e do caminho da página. O sitemap oficial lista as rotas publicadas; as equivalências entre slugs traduzidos ficam no HTML. O `robots.txt` gerado anuncia o sitemap quando há `site`. Em um site de projeto do GitHub Pages, o crawler consulta o `robots.txt` na raiz do domínio, de modo que o arquivo dentro do subcaminho não controla o domínio; nesse caso, o sitemap pode ser submetido diretamente. O workflow do Pages informa `site` e `base` ao Astro via `PAGES_SITE` e `PAGES_BASE`, usando a origem e o subcaminho consultados no GitHub. O subcaminho é vazio em um site de usuário e corresponde ao nome do repositório em um site de projeto.

Para traduzir uma entrada, crie um arquivo com `locale: en` e a mesma `translationKey` da versão PT, mantendo um `slug` apropriado em inglês. Localize título, resumo, corpo, categorias, rótulos e notas de figuras; preserve valores e fontes. Rascunhos não contam como tradução disponível. A home, as listagens e os layouts compartilham a marcação em `src/views/`; os textos da interface ficam em `src/i18n/`.

### Conteúdo e estudos de caso

As coleções `projects` e `articles` usam loaders de arquivos locais e esquemas em `src/content.config.ts`. Metadados incluem `translationKey`, idioma, slug, título, resumo e categoria; projetos acrescentam tecnologias, status (se confirmado), destaque e repositório opcional; artigos acrescentam data real de publicação. A chave de tradução é estável entre idiomas, enquanto os slugs são localizados e únicos por coleção e idioma. Rascunhos ficam fora das rotas e listagens públicas.

Desde a Fase 5, os destaques, o catálogo e as páginas individuais leem a coleção `projects`. Para adicionar um projeto em português, criar um `.md` em `src/content/projects/pt-BR/`, usar um registro existente como exemplo e preencher `locale`, `translationKey`, `slug`, `title`, `area`, `summary`, `technologies` e `order`. `featured: true` inclui o projeto na home; `draft: true` o exclui de listagens e rotas. Alterar o slug muda o endereço público e a âncora do card. A listagem valida slugs e chaves de tradução únicos por idioma, e o filtro é gerado a partir das áreas dos projetos publicados.

O layout de estudo de caso prevê: resumo executivo, contexto, pergunta de pesquisa, objetivos, fonte dos dados, análise exploratória, metodologia, modelagem quando aplicável, resultados, visualizações, limitações, conclusões, próximos passos e link para o GitHub quando informado. O corpo Markdown/MDX guarda a narrativa; o sumário deriva dos títulos existentes. Seções sem evidência ficam ausentes ou marcadas como pendentes quando relevante, com status de desenvolvimento somente quando confirmado.

`CaseStudyLayout` usa `PageLayout` com uma coluna de leitura, sumário derivado dos títulos Markdown e `DataFigure` opcional perto do resumo. O gráfico usa barras HTML decorativas e valores textuais visíveis, com legenda e link para a fonte fixada por commit; imagens originais podem ser consultadas nos repositórios. Essa implementação evita republicar arquivos sem licença confirmada e funciona sem JavaScript.

Os projetos aceitam apenas `.md`. [content.ts](../src/utils/content.ts) exclui rascunhos, gera rotas por `slug` e associa traduções por `translationKey`. [projects.ts](../src/utils/projects.ts) ordena por `order` e desempata pelo `slug`. A [seleção da home](../src/data/featured-projects.ts) filtra essa lista por `featured`; não há cadastro separado de cartões.

Markdown cobre texto, tabelas, código e imagens. MDX incorpora componentes quando necessário, incluindo futuras explorações interativas que só carreguem JavaScript na página que as usa e ofereçam alternativa estática. Desde a Fase 6, Astro usa o mesmo processador Sätteri para Markdown e MDX, com `satteri-katex` gerando MathML no build. A opção de HTML bruto do processador converte o MathML em elementos durante a compilação MDX. Os arquivos de conteúdo são fontes editoriais confiáveis do repositório.

### Adicionar um artigo

Crie um `.md` ou `.mdx` em `src/content/articles/`. Use `locale: pt-BR`, `translationKey` e `slug` sem acentos, `title`, `summary` e, se útil, `category`. Quando o texto estiver aprovado, informe `publishedAt: 'AAAA-MM-DD'` e `draft: false`. Sem `draft: false`, a entrada não aparece no catálogo, nos recentes nem em uma URL individual. A listagem ordena da publicação mais recente para a mais antiga.

O título do frontmatter é o `h1` da página; comece os títulos do corpo em `##`. Use `$...$` para fórmula inline e delimitadores `$$` em linhas próprias para fórmula em bloco. Para exibir um cifrão literal, use `\$`. Indique a linguagem em blocos de código (por exemplo, `r`, `python` ou `sql`) para ativar o realce. Para incorporar um componente Astro, use `.mdx`. Revise a prévia e o build antes de disponibilizar o artigo.

### Componentes reutilizáveis

| Componente | Responsabilidade |
| --- | --- |
| `BaseLayout`, `PageMetadata` | HTML semântico, idioma, link de salto, fontes/tema e metadados. |
| `PortfolioLayout`, `ProfileSidebar`, `SectionNav` | Grid, identidade, navegação por âncoras e estado ativo; variação compacta no mobile. |
| `LanguageSwitcher`, `ThemeToggle`, `SocialLinks` | Preferências de visualização e canais verificados. |
| `SectionHeading`, `Tag`, `TextLink` | Cabeçalhos, metadados técnicos e links com estados consistentes. |
| `ProjectCard`, `ArticleCard`, `TimelineEntry` | Resumos de conteúdo e registros de formação/experiência. |
| `ProjectFilter` | Filtrar o catálogo por categoria; mostrar todos os projetos quando JavaScript indisponível. |
| `CaseStudyLayout`, `ArticleLayout`, `DataFigure` | Estrutura de leitura, sumário quando útil, e figuras com legenda e alternativa acessível. |

## Tokens de design

| Variável CSS | Escuro (padrão) | Claro |
| --- | --- | --- |
| `--color-bg` | `#09090B` | `#FAFAFA` |
| `--color-surface` | `#111113` | `#FFFFFF` |
| `--color-border` | `#27272A` | `#E4E4E7` |
| `--color-text` | `#FAFAFA` | `#18181B` |
| `--color-muted` | `#A1A1AA` | `#71717A` |
| `--color-accent` | `#5EEAD4` | `#0F766E` |
| `--color-primary` | `#14B8A6` | `#0F766E` (proposta) |
| `--color-on-primary` | `#09090B` | `#FFFFFF` (proposta) |
| `--color-focus` | `#5EEAD4` | `#0F766E` |
| `--color-control` | `#71717A` | `#71717A` |

- `--font-sans`: Geist Sans; `--font-mono`: JetBrains Mono para datas, categorias e tecnologia. Na Fase 1 foram incorporados os WOFF2 variáveis do subconjunto latino via Fontsource (`@fontsource-variable/geist` e `@fontsource-variable/jetbrains-mono`, ambos `5.3.1`), com cobertura verificada de português e inglês. O Vite versiona os arquivos em `src/assets/fonts/`; as licenças OFL são distribuídas em `public/licenses/`. Carregar prioritariamente apenas o que a primeira tela precisa.
- Base tipográfica: `1rem` com entrelinha `1.6` no texto corrido; medida-alvo de `65–70ch`; título principal fluido entre `2rem` e `3.5rem`. Escala de espaço proposta: `4, 8, 12, 16, 24, 32, 48, 64 px` em `rem`; raio de `8–12 px`; transições de `150–200 ms`.
- Tema escuro no HTML/CSS inicial. Um script inline no `<head>` lê uma preferência válida de `localStorage` antes da primeira pintura e atualiza `data-theme` no elemento raiz; falha de armazenamento preserva o padrão e permite alternar na sessão da página. Usar `color-scheme` para alinhar controles nativos.
- Contraste calculado: `#71717A` sobre `#FAFAFA` dá `4,63:1`; evitar reduzir a opacidade desse texto no tema claro. `#FAFAFA` sobre `#14B8A6` dá `2,38:1`, por isso o botão primário escuro recebe texto `#09090B` (`7,99:1`). Bordas discretas são decorativas; componentes devem ter outros indicadores visíveis de interação e foco.
- Na Fase 2, `src/styles/global.css` passou a expor esses tokens pelas classes do Tailwind e por variáveis CSS. O `ThemeToggle` reutiliza um botão nativo com rótulo fixo, `aria-pressed` e alvo de pelo menos 44 px. Apenas a posição do indicador é animada, com movimento permitido: foco e cores do tema atualizam de imediato.

## Estrutura prevista

```text
public/
├── documents/             # currículo, quando disponível
└── licenses/              # licenças das fontes distribuídas
src/
├── assets/                # figuras e imagens otimizadas pelo Astro
│   └── fonts/             # WOFF2 locais
├── components/
├── layouts/
├── pages/
│   ├── index.astro
│   ├── projetos/
│   ├── artigos/
│   └── en/
├── views/                 # apresentação compartilhada entre idiomas
├── content/
│   ├── projects/
│   └── articles/
├── content.config.ts
├── styles/
├── i18n/
└── data/
.github/workflows/
docs/arquitetura.md
.nvmrc
astro.config.mjs
tsconfig.json
package.json
package-lock.json
README.md
ROADMAP.md
```

Consulte [src/pages/](../src/pages/) para conferir as rotas implementadas.

## Compatibilidade, riscos e validação

- **Ambiente:** o registro npm retornou Astro `7.5.1`, Tailwind e `@tailwindcss/vite` `4.3.5`, TypeScript `7.0.2`, `@astrojs/check` `0.9.12`, `@lucide/astro` `1.91.0`, `@astrojs/mdx` `8.2.0` e `@astrojs/sitemap` `3.7.8`, como versões estáveis nos canais `latest` consultados. O Astro exige Node `>=22.23.4`. Para a Fase 1, propor Node 24 LTS e TypeScript `6.0.3`, já que o verificador consultado aceita TS 5 ou 6. Reconfirmar versões, requisitos e resolução em conjunto antes da instalação. Usar o mesmo Node no ambiente local e no CI.
- **Conteúdo:** validar experiência, competências, datas da formação, artigos e currículo com Geovani antes de publicar. Para projetos de educação e varejo, revisar licença e permissão antes de redistribuir dados ou imagens; evitar dados pessoais ou confidenciais. Sem material publicável, usar uma descrição de escopo verificável.
- **Manutenção:** traduzir apenas o conteúdo pronto e reaproveitar layouts e assets. Evitar dependências globais para matemática, gráficos e animações. O assistente econômico pode ser documentado como estudo de caso sem hospedar uma API de demonstração.
- **Deploy gratuito:** GitHub Pages no plano Free pressupõe repositório público. Definir o repositório e o endereço antes da Fase 9; testar o build também sob subcaminho, inclusive URLs profundas, sitemap, imagens e download de currículo.
- **Qualidade:** começar `astro check` e build na Fase 1; testar cada interação na fase que a introduz. Na Fase 8, combinar Lighthouse com testes manuais em teclado, leitor de tela, zoom, navegação sem JavaScript e movimento reduzido. Verificar reflow em 320 px CSS; tabelas e código grandes podem ter rolagem local, sem criar overflow na página.

### Documentação consultada

[Instalação Astro](https://docs.astro.build/en/install-and-setup/) · [TypeScript](https://docs.astro.build/en/guides/typescript/) · [Tailwind com Astro](https://tailwindcss.com/docs/installation/framework-guides/astro) · [Coleções](https://docs.astro.build/en/guides/content-collections/) · [i18n](https://docs.astro.build/en/guides/internationalization/) · [MDX](https://docs.astro.build/en/guides/integrations-guide/mdx/) · [Lucide](https://lucide.dev/guide/installation#astro) · [Node LTS](https://nodejs.org/en/about/previous-releases) · [Deploy Astro no Pages](https://docs.astro.build/en/guides/deploy/github/) · [Publicação no GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Geist](https://vercel.com/font) · [JetBrains Mono](https://www.jetbrains.com/lp/mono/)
