import Link from 'next/link';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { FeatureGrid, PageHead } from '../sections/Blocks';
import { localePath, type Locale } from '@/i18n/locales';
import type { Messages } from '@/i18n/messages';
import { legalHtml } from '@/lib/legal';
import { links } from '@/site/links';
import { legalDocs, metronomeDocs, pagePaths } from '@/site/pages';

type P = { locale: Locale; t: Messages };

const docIcons: Record<string, string> = {
  terms: 'gavel',
  privacy: 'shield',
  children: 'family_restroom',
  community: 'diversity_3',
  childSafety: 'health_and_safety',
  premiumTerms: 'workspace_premium',
  refunds: 'currency_exchange',
  deleteAccount: 'person_remove',
  cookies: 'cookie',
  legalNotice: 'info',
  schoolTerms: 'apartment',
  dpa: 'handshake',
};

export function LegalIndex({ locale, t }: P) {
  const p = (to: string) => localePath(locale, to);
  const l = t.legal;
  const group = (g: string) => (
    <div className="grid three">
      {legalDocs
        .filter((d) => d.group === g)
        .map((d) => (
          <Link className="card state" href={p(d.slug)} key={d.slug}>
            <span className="bubble">
              <Icon name={docIcons[d.key]} />
            </span>
            <h3 className="title-m">{l.docs[d.key].title}</h3>
            <p className="body-m muted">{l.docs[d.key].text}</p>
            <span className="btn btn-text">{t.common.read}</span>
          </Link>
        ))}
    </div>
  );
  return (
    <>
      <PageHead eyebrow={l.eyebrow} title={l.title} lead={l.lead} />
      <section className="section alt">
        <div className="wrap">
          <h2 className="title-l" style={{ marginBottom: 16 }}>
            {l.everyone}
          </h2>
          {group('everyone')}
          <h2 className="title-l" style={{ margin: '40px 0 16px' }}>
            {l.schools}
          </h2>
          {group('schools')}
        </div>
      </section>
    </>
  );
}

function DocLayout({ side, html, title }: { side: React.ReactNode; html: string; title: string }) {
  return (
    <section className="section" style={{ paddingTop: 40 }}>
      <div className="wrap with-side">
        {side}
        <article className="doc">
          <h1>{title}</h1>
          <div dangerouslySetInnerHTML={{ __html: html }} />
        </article>
      </div>
    </section>
  );
}

export function LegalDoc({ locale, t, slug, file }: P & { slug: string; file: string }) {
  const p = (to: string) => localePath(locale, to);
  const { title, html } = legalHtml('legal', locale, file);
  const side = (
    <nav className="side" aria-label={t.legal.documents}>
      <h2>{t.legal.documents}</h2>
      <ul>
        {legalDocs.map((d) => (
          <li key={d.slug}>
            <Link className="state" href={p(d.slug)} aria-current={d.slug === slug ? 'page' : undefined}>
              {t.legal.docs[d.key].title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
  return <DocLayout side={side} html={html} title={title} />;
}

export function MetronomeDoc({ locale, t, slug, file }: P & { slug: string; file: string }) {
  const p = (to: string) => localePath(locale, to);
  const { title, html } = legalHtml('legal-metronome', locale, file);
  const m = t.metronome;
  const side = (
    <nav className="side" aria-label={m.legalTitle}>
      <h2>{m.legalTitle}</h2>
      <ul>
        <li>
          <Link className="state" href={p(pagePaths.metronome)}>
            <Icon name="nest_clock_farsight_analog" />
            {t.common.nav.metronome}
          </Link>
        </li>
        {metronomeDocs.map((d) => (
          <li key={d.slug}>
            <Link className="state" href={p(d.slug)} aria-current={d.slug === slug ? 'page' : undefined}>
              {m[d.key]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
  return <DocLayout side={side} html={html} title={title} />;
}

export function Metronome({ locale, t }: P) {
  const p = (to: string) => localePath(locale, to);
  const m = t.metronome;
  return (
    <div className="metro">
      <section className="metro-hero">
        <div className="wrap split">
          <div>
            <p className="eyebrow">{m.eyebrow}</p>
            <h1 className="display" style={{ marginTop: 8 }}>
              {m.title}
            </h1>
            <p className="body-l muted" style={{ marginTop: 16, maxWidth: 560 }}>
              {m.lead}
            </p>
            <div className="actions">
              <Button href={links.metronomeGooglePlay} icon="android" soon={t.common.comingSoon}>
                {m.getIt}
              </Button>
            </div>
          </div>
          <div className="preview">
            <img src="/images/metronome-app.png" alt={m.imageAlt} width={786} height={1704} />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2 className="headline-l">{m.featuresTitle}</h2>
          </div>
          <FeatureGrid items={m.features} cols="four" />
        </div>
      </section>
      <section className="section alt">
        <div className="wrap split">
          <div>
            <h2 className="headline-s">{m.privacyTitle}</h2>
            <p className="body-l" style={{ marginTop: 12 }}>
              {m.privacyText}
            </p>
            <div className="actions">
              {metronomeDocs.map((d) => (
                <Button key={d.slug} href={p(d.slug)} variant="outlined">
                  {m[d.key]}
                </Button>
              ))}
            </div>
          </div>
          <div>
            <h2 className="headline-s">{m.partOf}</h2>
            <p className="body-l" style={{ marginTop: 12 }}>
              {m.partOfText}
            </p>
            <div className="actions">
              <Button href={p('')} variant="outlined">
                {t.meta.siteName}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
