import { defaultLocale, isLocale, locales, type Locale } from '@/i18n/locales';
import { routes, type Route } from './pages';

export type Resolved = { locale: Locale; path: string; route: Route };

export function resolve(slug: string[] | undefined): Resolved | null {
  const parts = slug ?? [];
  const locale = isLocale(parts[0]) ? parts[0] : defaultLocale;
  const rest = locale === defaultLocale && !isLocale(parts[0]) ? parts : parts.slice(1);
  const path = rest.join('/');
  const hit = routes.find((r) => r.path === path);
  return hit ? { locale, path, route: hit.route } : null;
}

export function allParams(): { slug: string[] }[] {
  // The notification emails link to /<lang>/email-settings, English too.
  const extra = [{ slug: [defaultLocale, 'email-settings'] }];
  return extra.concat(locales.flatMap((l) =>
    routes.map((r) => {
      const parts = [...(l === defaultLocale ? [] : [l]), ...(r.path ? r.path.split('/') : [])];
      return { slug: parts };
    }),
  ));
}
