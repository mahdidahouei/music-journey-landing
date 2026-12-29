import { Icon } from '../ui/Icon';
import { localeNames, localePath, locales, type Locale } from '@/i18n/locales';
import type { Messages } from '@/i18n/messages';

/**
 * The language menu (Material 3 menu). Its links are plain links (a full page load), so the
 * browser can play the language flip between the two pages (src/lib/motion/flip.ts).
 */
export function LanguageMenu({ locale, path, t, placement = 'bottom' }: { locale: Locale; path: string; t: Messages; placement?: 'top' | 'bottom' }) {
  const id = `language-menu-${placement}`;
  return (
    <div className="menu" data-toggle-root="" data-placement={placement}>
      <button
        type="button"
        className="btn btn-text state"
        data-toggle="menu"
        aria-expanded="false"
        aria-controls={id}
        aria-haspopup="true"
        aria-label={`${t.common.language}: ${localeNames[locale]}`}
      >
        <Icon name="language" />
        <span lang={locale}>{localeNames[locale]}</span>
        <Icon name="keyboard_arrow_down" className="chevron" />
      </button>
      <div className="menu-panel" id={id}>
        <nav aria-label={t.common.language}>
          {locales.map((l, i) => (
            <a
              key={l}
              className="state"
              style={{ '--i': i } as React.CSSProperties}
              href={localePath(l, path)}
              hrefLang={l}
              lang={l}
              data-lang={l}
              aria-current={l === locale ? 'true' : undefined}
            >
              <span>
                {localeNames[l]}
                {l !== locale && <small lang={locale}>{t.common.languageEnglishNames[l]}</small>}
              </span>
              {l === locale && <Icon name="check" />}
            </a>
          ))}
        </nav>
        <p className="note">{t.common.languageNote}</p>
      </div>
    </div>
  );
}
