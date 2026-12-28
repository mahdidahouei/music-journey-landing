import { Icon } from './Icon';
import { localeNames, localePath, locales, type Locale } from '@/i18n/locales';
import type { Messages } from '@/i18n/messages';

export function LanguageMenu({ locale, path, t }: { locale: Locale; path: string; t: Messages }) {
  return (
    <details className="menu">
      <summary className="btn btn-text" aria-label={t.common.language}>
        <Icon name="language" />
        {localeNames[locale]}
      </summary>
      <div className="menu-panel" role="menu">
        {locales.map((l) => (
          <a key={l} href={localePath(l, path)} hrefLang={l} lang={l} data-lang={l} role="menuitem" aria-current={l === locale ? 'true' : undefined}>
            <span>
              {localeNames[l]} <small lang={locale}>{t.common.languageEnglishNames[l]}</small>
            </span>
            {l === locale && <Icon name="check" />}
          </a>
        ))}
        <p className="note">{t.common.languageNote}</p>
      </div>
    </details>
  );
}
