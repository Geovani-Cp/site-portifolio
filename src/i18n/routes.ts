import { getRelativeLocaleUrl } from 'astro:i18n';
import { locales, type Locale } from './config';

const paths = {
  'pt-BR': { home: '', projects: 'projetos', articles: 'artigos' },
  en: { home: '', projects: 'projects', articles: 'articles' },
};

export type PageKind = keyof typeof paths.en;
export type AlternateUrls = Partial<Record<Locale, string>>;

export function getPageUrl(locale: Locale, page: PageKind, slug?: string) {
  const path = [paths[locale][page], slug].filter(Boolean).join('/');
  return getRelativeLocaleUrl(locale, path ? `${path}/` : undefined);
}

export function getIndexAlternates(page: PageKind): AlternateUrls {
  return Object.fromEntries(locales.map((locale) => [locale, getPageUrl(locale, page)]));
}
