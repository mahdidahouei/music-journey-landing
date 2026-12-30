import type { MetadataRoute } from 'next';
import { defaultLocale, localePath, locales } from '@/i18n/locales';
import { isUnlistedPath, routes } from '@/site/pages';

export const dynamic = 'force-static';

const site = 'https://musicjourney.app';

/** Every page in every language, each with its translations (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
  return routes
    .filter((r) => !isUnlistedPath(r.path))
    .map((r) => ({
      url: site + localePath(defaultLocale, r.path),
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, site + localePath(l, r.path)])) },
      ...(r.route.kind === 'school' ? { lastModified: r.route.school.last_changed ?? r.route.school.updated_at } : {}),
      changeFrequency: r.route.kind === 'school' || r.route.kind === 'city' ? ('weekly' as const) : ('monthly' as const),
      priority: r.path === '' ? 1 : r.route.kind === 'school' ? 0.5 : 0.6,
    }));
}
