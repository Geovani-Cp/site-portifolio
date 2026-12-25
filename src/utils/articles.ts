import type { Locale } from '../i18n/config';
import { getPublishedEntries } from './content';

export async function getPublishedArticles(locale: Locale) {
  const articles = await getPublishedEntries('articles', locale);
  return articles.sort((a, b) =>
    (b.data.publishedAt ?? '').localeCompare(a.data.publishedAt ?? '') ||
    a.data.slug.localeCompare(b.data.slug),
  );
}
