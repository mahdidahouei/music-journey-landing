export const locales = ['en', 'es', 'nl', 'tr', 'ru', 'fa'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeNames: Record<Locale, string> = {
  en: 'English',
  es: 'Español',
  nl: 'Nederlands',
  tr: 'Türkçe',
  ru: 'Русский',
  fa: 'فارسی',
};

export const isRtl = (l: Locale) => l === 'fa';

export const isLocale = (v: string | undefined): v is Locale =>
  !!v && (locales as readonly string[]).includes(v);

/** English lives at the root, every other language under its code: /nl/terms/. */
export function localePath(locale: Locale, path: string): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  const parts = [locale === defaultLocale ? '' : locale, clean].filter(Boolean);
  return parts.length ? `/${parts.join('/')}/` : '/';
}
