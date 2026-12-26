# Portfólio bilíngue e documentação — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use subagent-driven-development or executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Apresentar cinco projetos e fornecer contexto para manutenção por outras IAs.

**Architecture:** Usar as coleções Markdown existentes. Manter a documentação operacional no repositório, fora do site.

**Tech Stack:** Astro, TypeScript, Markdown, Node 24.24.0, npm.

**Spec:** [Escopo aprovado](../specs/2026-12-25-portfolio-design.md)

## Global Constraints

Preservar rotas e layout, manter paridade PT/EN, não executar código dos estudos, não publicar nem enviar sem nova autorização.

## Review Focus

- Links antigos de futebol devem continuar funcionando.
- O seletor deve abrir o mesmo estudo traduzido.
- Os cinco cartões devem aparecer sem duplicação.
- Resultados devem corresponder às fontes e explicitar limitações.
- Uma nova IA deve distinguir a prévia do conteúdo publicado.

---

### Task 1: Conteúdo em `src/content/projects/`

- [x] Confirmar a lacuna inicial: `find src/content/projects -name '*.md' | wc -l` retorna 8, não 10.
- [x] Atualizar `pt-BR/analise-futebol.md` e `en/football-analytics.md` sem mudar slugs ou chave. Consultar `Geovani-Cp/predicao-vitoria-mandante` em `2e4e2ce92f8f2e7515e46e11128c2d7f549d688e`, distinguindo Elo e odds no teste cronológico.
- [x] Criar `pt-BR/risco-retorno-b3.md` e `en/b3-risk-return.md` com chave `risco-retorno-b3`, ordem 4 e destaque. Mover a ordem do assistente para 5 em `pt-BR/assistente-economico.md` e `en/economic-intelligence-assistant.md`. Conferir quatro ativos e carteira em `Geovani-Cp/analise-risco-retorno-b3`, `relatorio.qmd` em `2e468f78876e10b9a7c159ae1387120d9b56bacb`.
- [x] Solicitar revisão estatística das afirmações nas duas línguas. Rodar `npm run check` e `PAGES_SITE=https://geovani-cp.github.io PAGES_BASE=/site-portifolio npm run build`: zero erros, 16 páginas no sitemap, cinco cartões por home e catálogo, links PT/EN recíprocos e slugs anteriores preservados.

### Task 2: Continuidade e prévia

- [x] Criar `AGENTS.md`, `docs/contexto-ia.md` e `docs/manutencao.md`; conectar `README.md`, `docs/arquitetura.md` e `ROADMAP.md`. Distinguir versão pública e alterações locais, explicar fontes, testes e aprovação de publicação.
- [x] Verificar destinos dos links relativos e `git diff --check`. Solicitar revisão independente do conjunto, incluindo arquivos novos.
- [x] Rodar `npm run dev -- --host 127.0.0.1` e verificar HTTP 200 nas quatro páginas dos estudos. Mostrar a prévia e aguardar aprovação antes de enviar ao GitHub.
