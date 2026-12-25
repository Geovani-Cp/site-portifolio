import type { Locale } from '../i18n/config';
import { getPublishedProjects } from '../utils/projects';

export async function getFeaturedProjects(locale: Locale) {
  const projects = await getPublishedProjects(locale);
  return projects.filter(({ data }) => data.featured);
}
