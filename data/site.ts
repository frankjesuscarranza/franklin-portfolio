/**
 * Locale-aware site data dispatcher.
 *
 * Import getSite() in components and call it with Astro.currentLocale:
 *   const site = getSite(Astro.currentLocale);
 *
 * Edit content in data/site.es.ts and data/site.en.ts.
 */

import { site as siteEs } from './site.es';
import { site as siteEn } from './site.en';

export type Locale = 'es' | 'en';

export const getSite = (locale: string | undefined): typeof siteEs => {
  return (locale === 'en' ? siteEn : siteEs) as typeof siteEs;
};

export const site = siteEs;

export type ProjectArchiveRow = (typeof siteEs.projectArchive)[number];
export type FeaturedProject = (typeof siteEs.featuredProjects)[number];
