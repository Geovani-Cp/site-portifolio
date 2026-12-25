// @ts-check
import { env } from 'node:process';
import { satteri } from '@astrojs/markdown-satteri';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { satteriKatex } from 'satteri-katex';
import { defaultLocale, locales } from './src/i18n/config.ts';

export default defineConfig({
  site: env.PAGES_SITE || undefined,
  base: env.PAGES_BASE || '/',
  output: 'static',
  integrations: [mdx(), sitemap()],
  markdown: {
    processor: satteri({
      // Parse the MathML emitted by the plugin into elements when compiling MDX.
      features: { math: true, rawHtml: true },
      mdastPlugins: [satteriKatex({ output: 'mathml' })],
    }),
  },
  i18n: {
    defaultLocale,
    locales: [...locales],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
