import { Icon } from './Icon';
import { Lockup } from './Lockup';
import { LanguageMenu } from './LanguageMenu';
import { localePath, type Locale } from '@/i18n/locales';
import type { Messages } from '@/i18n/messages';
import { pagePaths } from '@/site/pages';

export function Header({ locale, path, t }: { locale: Locale; path: string; t: Messages }) {
  const p = (to: string) => localePath(locale, to);
  const main = [
    { to: pagePaths.students, label: t.common.nav.students },
    { to: pagePaths.teachers, label: t.common.nav.teachers },
    { to: pagePaths.schools, label: t.common.nav.schools },
    { to: pagePaths.pricing, label: t.common.nav.pricing },
    { to: pagePaths.help, label: t.common.nav.help },
  ];
  const current = (to: string) => (path === to || (to && path.startsWith(`${to}/`)) ? 'page' : undefined);
  return (
    <header className="topbar">
      <a className="skip" href="#main">
        {t.common.skip}
      </a>
      <div className="wrap">
        <details className="menu drawer">
          <summary className="iconbtn" aria-label={t.common.menu}>
            <Icon name="menu" />
          </summary>
          <nav className="menu-panel" aria-label={t.common.menu}>
            <div className="drawer-head">
              <Lockup href={p('')} name={t.meta.siteName} />
            </div>
            {main.map((m) => (
              <a key={m.to} href={p(m.to)} aria-current={current(m.to)}>
                {m.label}
              </a>
            ))}
            <a href={p(pagePaths.metronome)} aria-current={current(pagePaths.metronome)}>
              {t.common.nav.metronome}
            </a>
            <a href={p(pagePaths.legal)} aria-current={current(pagePaths.legal)}>
              {t.common.nav.legal}
            </a>
            <hr />
            <a href={p(pagePaths.getApp)}>{t.common.getTheApp}</a>
          </nav>
        </details>
        <Lockup href={p('')} name={t.meta.siteName} />
        <nav className="mainnav" aria-label={t.common.menu}>
          {main.map((m) => (
            <a key={m.to} href={p(m.to)} aria-current={current(m.to)}>
              {m.label}
            </a>
          ))}
        </nav>
        <LanguageMenu locale={locale} path={path} t={t} />
        <a className="btn btn-filled getapp" href={p(pagePaths.getApp)}>
          <Icon name="download" />
          {t.common.getTheApp}
        </a>
      </div>
    </header>
  );
}
