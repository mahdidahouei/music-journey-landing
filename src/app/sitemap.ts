import type { MetadataRoute } from 'next';
import { defaultLocale, localePath, locales } from '@/i18n/locales';
import { routes } from '@/site/pages';

export const dynamic = 'force-static';

const site = 'https://musicjourney.app';

/** Every page in every language, each with its translations (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
  return routes
    .filter((r) => r.path !== '404')
    .map((r) => ({
      url: site + localePath(defaultLocale, r.path),
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, site + localePath(l, r.path)])) },
      changeFrequency: 'monthly' as const,
      priority: r.path === '' ? 1 : 0.6,
    }));
}
