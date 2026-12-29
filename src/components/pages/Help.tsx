import Link from 'next/link';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { Faq, findQuestions, PageHead } from '../sections/Blocks';
import { ContactForm } from '@/features/contact/ContactForm';
import { localePath, type Locale } from '@/i18n/locales';
import type { Messages } from '@/i18n/messages';
import { pagePaths } from '@/site/pages';

type P = { locale: Locale; t: Messages };

function StillNeedHelp({ locale, t }: P) {
  return (
    <section className="section tint">
      <div className="wrap">
        <h2 className="headline-s">{t.common.stillNeedHelp}</h2>
        <p className="body-l" style={{ marginTop: 8 }}>
          {t.common.stillNeedHelpText}
        </p>
        <div className="actions">
          <Button href={localePath(locale, pagePaths.contact)} variant="outlined" icon="mail">
            {t.help.contact}
          </Button>
        </div>
      </div>
    </section>
  );
}

export function Help({ locale, t }: P) {
  const p = (to: string) => localePath(locale, to);
  const h = t.help;
  const popular = findQuestions(t, h.popular);
  return (
    <>
      <PageHead eyebrow={h.eyebrow} title={h.title} />
      <section className="section alt">
        <div className="wrap">
          <div className="section-head">
            <h2 className="headline-s">{h.topicsTitle}</h2>
          </div>
          <div className="grid four">
            {h.topics.map((x) => (
              <Link className="card state" key={x.id} href={`${p(pagePaths.questions)}#${x.id}`}>
                <span className="bubble">
                  <Icon name={x.icon} />
                </span>
                <h3 className="title-m">{x.title}</h3>
                <p className="body-m muted">{x.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <div className="section-head">
            <h2 className="headline-s">{h.popularTitle}</h2>
          </div>
          <ul className="links">
            {popular.map((q) => (
              <li key={q.id}>
                <a href={q.id === 'child-approval' ? p(pagePaths.article) : `${p(pagePaths.questions)}#${q.id}`}>
                  <span>{q.q}</span>
                  <Icon name="chevron_right" flip />
                </a>
              </li>
            ))}
          </ul>
          <div className="actions">
            <Button href={p(pagePaths.questions)} variant="text" icon="help">
              {t.common.allQuestions}
            </Button>
          </div>
        </div>
      </section>
      <StillNeedHelp locale={locale} t={t} />
    </>
  );
}

export function Article({ locale, t }: P) {
  const p = (to: string) => localePath(locale, to);
  const a = t.article;
  return (
    <section className="section">
      <div className="wrap columns">
        <article className="doc">
          <p className="body-m muted">
            <Link href={p(pagePaths.help)}>{a.breadcrumb[0]}</Link> | <Link href={`${p(pagePaths.questions)}#parents`}>{a.breadcrumb[1]}</Link>
          </p>
          <h1 style={{ marginTop: 16 }}>{a.title}</h1>
          <p className="body-m muted">{a.updated}</p>
          <p style={{ color: 'var(--on-surface)' }}>{a.intro}</p>
          <ol>
            {a.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <p style={{ color: 'var(--on-surface)' }}>{a.outro}</p>
        </article>
        <aside>
          <h2 className="title-m" style={{ marginBottom: 12 }}>
            {a.related}
          </h2>
          <ul className="links">
            <li>
              <Link className="state" href={`${p(pagePaths.questions)}#child-no-email`}>
                <span>{a.relatedLinks.childView}</span>
                <Icon name="chevron_right" flip />
              </Link>
            </li>
            <li>
              <Link className="state" href={`${p(pagePaths.questions)}#second-parent`}>
                <span>{a.relatedLinks.guardian}</span>
                <Icon name="chevron_right" flip />
              </Link>
            </li>
            <li>
              <Link className="state" href={p('children')}>
                <span>{a.relatedLinks.legal}</span>
                <Icon name="chevron_right" flip />
              </Link>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
}

export function Questions({ locale, t }: P) {
  const q = t.questions;
  return (
    <>
      <PageHead eyebrow={q.eyebrow} title={q.title} />
      <section className="section" style={{ paddingTop: 16 }}>
        <div className="wrap with-side">
          <nav className="side" aria-label={q.topicsTitle}>
            <h2>{q.topicsTitle}</h2>
            <ul>
              {q.groups.map((g) => (
                <li key={g.id}>
                  <a className="state" href={`#${g.id}`}>
                    <Icon name={g.icon} />
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            {q.groups.map((g) => (
              <section className="faq-group" id={g.id} key={g.id}>
                <h2 className="title-l">
                  <span className="bubble" style={{ marginBottom: 0 }}>
                    <Icon name={g.icon} />
                  </span>
                  {g.title}
                </h2>
                <Faq items={g.items} />
              </section>
            ))}
          </div>
        </div>
      </section>
      <StillNeedHelp locale={locale} t={t} />
    </>
  );
}

export function Contact({ locale, t }: P) {
  const c = t.contact;
  return (
    <>
      <PageHead eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
      <section className="section" style={{ paddingTop: 8 }}>
        <div className="wrap columns">
          <ContactForm t={t} locale={locale} privacyHref={localePath(locale, 'privacy')} />
          <div>
            <h2 className="title-l" style={{ marginBottom: 8 }}>
              {c.otherTitle}
            </h2>
            {c.other.map((o) => (
              <div className="info" key={o.title}>
                <Icon name={o.icon} />
                <div>
                  {o.title.includes('@') ? (
                    <a className="title-m" href={`mailto:${o.title}`}>
                      {o.title}
                    </a>
                  ) : (
                    <p className="title-m">{o.title}</p>
                  )}
                  <p className="body-m muted">{o.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
