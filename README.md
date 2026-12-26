# Portfólio de Geovani Carvalho

Portfólio bilíngue de Estatística e Ciência de Dados, gerado com Astro, TypeScript e Tailwind CSS. O site é estático e funciona sem APIs externas, servidor dedicado ou banco de dados.

O [contexto da prévia](docs/contexto-ia.md) distingue o conteúdo local da publicação inicial e identifica as fontes dos estudos. Para retomar o trabalho com outra IA, comece pelo [AGENTS.md](AGENTS.md).

## Executar localmente

Use a versão do Node.js indicada em `.nvmrc`. Com o Node ativo:

```bash
npm ci
npm run dev -- --host 127.0.0.1
```

Para conferir a versão estática na raiz:

```bash
npm run check
npm run build
npm run preview
```

Sem o endereço de publicação, o build local serve as páginas normalmente e omite sitemap e metadados que precisam de URLs absolutas. Para reproduzir o build de um site de projeto:

```bash
PAGES_SITE=https://geovani-cp.github.io PAGES_BASE=/site-portifolio npm run build
```

Para um site publicado na raiz, omita `PAGES_BASE`. O GitHub Actions fornece os dois valores automaticamente no deploy. O [guia de manutenção](docs/manutencao.md) mostra como servir e testar o build com subcaminho.

## Atualizar conteúdo

| O que atualizar | Onde |
| --- | --- |
| Projeto ou estudo de caso | `src/content/projects/pt-BR/` e `src/content/projects/en/` |
| Artigo ou nota | `src/content/articles/`, em Markdown ou MDX |
| Textos da home e rótulos de interface | `src/i18n/pt-BR.ts` e `src/i18n/en.ts` |
| Nome e perfil do GitHub | `src/data/profile.ts` |

Para projetos, use um estudo existente como exemplo. `featured: true` mostra o projeto na home. Para artigos, a publicação requer `draft: false` e `publishedAt: 'AAAA-MM-DD'`; rascunhos ficam fora do catálogo e das rotas. Mantenha a mesma `translationKey` entre traduções e escolha um `slug` em cada idioma. Em estudos de caso, registre fonte e versão para métricas e gráficos.

O [guia de arquitetura](docs/arquitetura.md) detalha os campos, as fórmulas e as convenções de tradução. Veja o [roadmap](ROADMAP.md) para o histórico de entrega e as medições.

## Publicar no GitHub Pages

1. Apresente a prévia local e obtenha autorização explícita para enviar à branch padrão (`main`) e para publicar. Faça o push apenas quando autorizado.
2. No repositório, abra **Settings → Pages** e, em **Build and deployment → Source**, selecione **GitHub Actions**.
3. Em **Actions → Publicar portfólio no GitHub Pages**, selecione a branch padrão e clique em **Run workflow**. O workflow instala as dependências com o lockfile, executa `npm run check`, gera `dist/` e publica esse artefato no ambiente `github-pages`.
4. Abra a URL apresentada pelo job de deploy e confira a home em português, `/en/`, uma página individual de projeto, o seletor de idiomas e `sitemap-index.xml` a partir do endereço do site.

O push não aciona o deploy por si só. A autorização de uma publicação anterior não vale para a próxima. O [workflow](.github/workflows/pages.yml) usa as permissões do GitHub Actions; não é necessário cadastrar um token pessoal.
