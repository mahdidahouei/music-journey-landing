import Link from 'next/link';
import { Lockup } from './Lockup';
import { LanguageMenu } from './LanguageMenu';
import { localePath, type Locale } from '@/i18n/locales';
import type { Messages } from '@/i18n/messages';
import { legalDocs, pagePaths } from '@/site/pages';

export function Footer({ locale, path, t }: { locale: Locale; path: string; t: Messages }) {
  const p = (to: string) => localePath(locale, to);
  const n = t.common.nav;
  const f = t.common.footer;
  return (
    <footer className="footer" id="site-end">
      <div className="wrap">
        <div className="footer-cols">
          <div className="about">
            <Lockup href={p('')} name={t.meta.siteName} />
            <p>{f.about}</p>
          </div>
          <nav aria-label={f.product}>
            <h2>{f.product}</h2>
            <ul>
              <li><Link href={p(pagePaths.students)}>{n.students}</Link></li>
              <li><Link href={p(pagePaths.teachers)}>{n.teachers}</Link></li>
              <li><Link href={p(pagePaths.schools)}>{n.schools}</Link></li>
              <li><Link href={p(pagePaths.pricing)}>{n.pricing}</Link></li>
              <li><Link href={p(pagePaths.directory)}>{t.directory.nav}</Link></li>
              <li><Link href={p(pagePaths.metronome)}>{n.metronome}</Link></li>
              <li><Link href={p(pagePaths.getApp)}>{t.common.getTheApp}</Link></li>
            </ul>
          </nav>
          <nav aria-label={f.help}>
            <h2>{f.help}</h2>
            <ul>
              <li><Link href={p(pagePaths.help)}>{f.helpCentre}</Link></li>
              <li><Link href={p(pagePaths.questions)}>{f.questions}</Link></li>
              <li><Link href={p(pagePaths.contact)}>{f.contact}</Link></li>
            </ul>
          </nav>
          <nav aria-label={f.legal}>
            <h2>{f.legal}</h2>
            <ul>
              {legalDocs.map((d) => (
                <li key={d.slug}>
                  <Link href={p(d.slug)}>{t.legal.docs[d.key].title}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>{f.copyright}</span>
          <LanguageMenu locale={locale} path={path} t={t} placement="top" />
        </div>
      </div>
    </footer>
  );
}
