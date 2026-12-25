import { getCollection } from 'astro:content';
import { locales, type Locale } from '../i18n/config';
import { getPageUrl, type AlternateUrls } from '../i18n/routes';

export async function getPublishedEntries<T extends 'articles' | 'projects'>(collection: T, locale: Locale) {
  const entries = await getCollection(collection, ({ data }) => data.locale === locale && !data.draft);

  for (const field of ['slug', 'translationKey'] as const) {
    if (new Set(entries.map(({ data }) => data[field])).size !== entries.length) {
      throw new Error(`Coleção ${collection}: ${field} duplicado em ${locale}`);
    }
  }

  return entries;
}

export async function getEntryAlternates(
  collection: 'articles' | 'projects',
  translationKey: string,
): Promise<AlternateUrls> {
  const alternates: AlternateUrls = {};
  for (const locale of locales) {
    const entries = await getPublishedEntries(collection, locale);
    const match = entries.find(({ data }) => data.translationKey === translationKey);
    if (match) alternates[locale] = getPageUrl(locale, collection, match.data.slug);
  }
  return alternates;
}

export async function getContentPaths<T extends 'articles' | 'projects'>(collection: T, locale: Locale) {
  const entries = await getPublishedEntries(collection, locale);
  return entries.map((entry) => ({
    params: { slug: entry.data.slug },
    props: { entry },
  }));
}
