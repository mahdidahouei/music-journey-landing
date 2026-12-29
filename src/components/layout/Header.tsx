import Link from 'next/link';
import { Icon } from '../ui/Icon';
import { buttonClass } from '../ui/button-class';
import { Lockup } from './Lockup';
import { LanguageMenu } from './LanguageMenu';
import { localePath, type Locale } from '@/i18n/locales';
import type { Messages } from '@/i18n/messages';
import { pagePaths } from '@/site/pages';

/** Material 3 top app bar; a modal navigation drawer below 1140 px. */
export function Header({ locale, path, t }: { locale: Locale; path: string; t: Messages }) {
  const p = (to: string) => localePath(locale, to);
  const n = t.common.nav;
  const main = [
    { to: pagePaths.students, label: n.students, icon: 'school' },
    { to: pagePaths.teachers, label: n.teachers, icon: 'piano' },
    { to: pagePaths.schools, label: n.schools, icon: 'apartment' },
    { to: pagePaths.pricing, label: n.pricing, icon: 'sell' },
    { to: pagePaths.help, label: n.help, icon: 'help' },
  ];
  const more = [
    { to: pagePaths.metronome, label: n.metronome, icon: 'nest_clock_farsight_analog' },
    { to: pagePaths.legal, label: n.legal, icon: 'gavel' },
  ];
  const current = (to: string) => (path === to || (to && path.startsWith(`${to}/`)) ? 'page' : undefined);
  return (
    <header className="topbar">
      <a className="skip" href="#main">
        {t.common.skip}
      </a>
      <div className="wrap">
        <div className="drawer" data-toggle-root="">
          <button type="button" className="iconbtn state" data-toggle="drawer" aria-expanded="false" aria-controls="nav-drawer" aria-label={t.common.menu}>
            <Icon name="menu" />
          </button>
          <div className="drawer-scrim" data-close="" aria-hidden="true" />
          <nav className="drawer-panel" id="nav-drawer" aria-label={t.common.menu}>
            <div className="drawer-head">
              <Lockup href={p('')} name={t.meta.siteName} />
              <button type="button" className="iconbtn state" data-close="" aria-label={t.common.close}>
                <Icon name="close" />
              </button>
            </div>
            {[...main, ...more].map((m) => (
              <Link key={m.to} className="state" href={p(m.to)} aria-current={current(m.to)}>
                <Icon name={m.icon} />
                {m.label}
              </Link>
            ))}
            <hr />
            <Link className="state" href={p(pagePaths.getApp)}>
              <Icon name="download" />
              {t.common.getTheApp}
            </Link>
          </nav>
        </div>
        <Lockup href={p('')} name={t.meta.siteName} />
        <nav className="mainnav" aria-label={t.common.menu}>
          {main.map((m) => (
            <Link key={m.to} className="state" href={p(m.to)} aria-current={current(m.to)}>
              {m.label}
            </Link>
          ))}
        </nav>
        <LanguageMenu locale={locale} path={path} t={t} />
        <Link className={buttonClass('filled', 'getapp')} href={p(pagePaths.getApp)}>
          <Icon name="download" />
          {t.common.getTheApp}
        </Link>
      </div>
    </header>
  );
}
