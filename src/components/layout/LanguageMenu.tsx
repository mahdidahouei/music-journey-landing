import { Icon } from '../ui/Icon';
import { localeNames, localePath, locales, type Locale } from '@/i18n/locales';
import type { Messages } from '@/i18n/messages';

/**
 * The language menu. Its links are plain links (a full page load), so the browser can play the
 * language flip between the two pages (src/lib/motion/flip.ts).
 */
export function LanguageMenu({ locale, path, t, placement = 'bottom' }: { locale: Locale; path: string; t: Messages; placement?: 'top' | 'bottom' }) {
  return (
    <details className="menu" data-motion="menu" data-placement={placement}>
      <summary className="btn btn-text state" aria-label={`${t.common.language}: ${localeNames[locale]}`}>
        <Icon name="language" />
        <span lang={locale}>{localeNames[locale]}</span>
        <Icon name="keyboard_arrow_down" className="chevron" />
      </summary>
      <div className="menu-panel">
        <nav aria-label={t.common.language}>
          {locales.map((l) => (
            <a
              key={l}
              className="state"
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
    </details>
  );
}
