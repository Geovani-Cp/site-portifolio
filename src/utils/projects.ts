import type { Locale } from '../i18n/config';
import { getPublishedEntries } from './content';

export async function getPublishedProjects(locale: Locale) {
  const projects = await getPublishedEntries('projects', locale);
  return projects.sort((a, b) => a.data.order - b.data.order || a.data.slug.localeCompare(b.data.slug));
}
