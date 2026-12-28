import { Button } from '../Button';
import { Icon } from '../Icon';
import { Faq, FeatureGrid, findQuestions, PageHead, Split, StoreButtons } from '../Blocks';
import { localePath, type Locale } from '@/i18n/locales';
import type { Messages } from '@/i18n/messages';
import { links } from '@/site/links';
import { pagePaths } from '@/site/pages';

type P = { locale: Locale; t: Messages };

export function Home({ locale, t }: P) {
  const p = (to: string) => localePath(locale, to);
  const h = t.home;
  const audiences = [
    { key: 'students', icon: 'school', to: pagePaths.students, ...h.audiences.students },
    { key: 'teachers', icon: 'piano', to: pagePaths.teachers, ...h.audiences.teachers },
    { key: 'schools', icon: 'apartment', to: pagePaths.schools, ...h.audiences.schools },
  ];
  return (
    <>
      <section className="hero" style={{ backgroundImage: 'image-set(url(/images/hero-small.jpg) 1x, url(/images/hero.jpg) 2x)' }}>
        <div className="wrap">
          <p className="eyebrow">{h.eyebrow}</p>
          <h1 className="display">{h.title}</h1>
          <p className="body-l">{h.lead}</p>
          <div className="actions">
            <Button href={p(pagePaths.getApp)} icon="download">
              {t.common.getTheApp}
            </Button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2 className="headline-l">{h.audiencesTitle}</h2>
          </div>
          <div className="grid three">
            {audiences.map((a) => (
              <a className="card" key={a.key} href={p(a.to)}>
                <span className="bubble">
                  <Icon name={a.icon} />
                </span>
                <h3 className="title-m">{a.title}</h3>
                <p className="body-m muted">{a.text}</p>
                <span className="btn btn-text">
                  <Icon name="arrow_forward" flip />
                  {t.common.learnMore}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Split alt {...h.practice} image="/images/app-practice.png" />
      <Split reverse {...h.discover} image="/images/app-discover.png" />
      <Split alt {...h.family} image="/images/app-family.png" />

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2 className="headline-l">{h.featuresTitle}</h2>
          </div>
          <FeatureGrid items={h.features} />
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <h2 className="headline-l">{h.startTitle}</h2>
          <p className="body-l" style={{ marginTop: 12, maxWidth: 720 }}>
            {h.startText}
          </p>
          <div className="actions">
            <StoreButtons t={t} />
            <Button href={p(pagePaths.schools)} variant="outlined">
              {h.forSchools}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

export function Students({ locale, t }: P) {
  const p = (to: string) => localePath(locale, to);
  const s = t.students;
  return (
    <>
      <PageHead eyebrow={s.eyebrow} title={s.title} lead={s.lead}>
        <div className="actions">
          <Button href={p(pagePaths.getApp)} icon="download">
            {t.common.getTheApp}
          </Button>
        </div>
      </PageHead>
      <Split alt {...s.learn} image="/images/app-learn.png" />
      <Split reverse {...s.family} image="/images/app-family.png" />
      <section className="section alt">
        <div className="wrap">
          <div className="section-head">
            <h2 className="headline-l">{t.common.questions}</h2>
          </div>
          <Faq items={findQuestions(t, s.questions)} openFirst />
          <div className="actions">
            <Button href={p(pagePaths.questions)} variant="text" icon="help">
              {t.common.allQuestions}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

export function Teachers({ locale, t }: P) {
  const p = (to: string) => localePath(locale, to);
  const s = t.teachers;
  return (
    <>
      <PageHead eyebrow={s.eyebrow} title={s.title} lead={s.lead}>
        <div className="actions">
          <Button href={p(pagePaths.getApp)} icon="download">
            {t.common.getTheApp}
          </Button>
        </div>
      </PageHead>
      <Split alt {...s.teach} image="/images/app-teach.png" />
      <Split reverse {...s.invite} image="/images/app-students.png" />
      <section className="section alt">
        <div className="wrap section-head">
          <p className="eyebrow">{s.hiring.eyebrow}</p>
          <h2 className="headline-l" style={{ marginTop: 8 }}>
            {s.hiring.title}
          </h2>
          <p className="body-l muted">{s.hiring.text}</p>
        </div>
      </section>
    </>
  );
}

export function Schools({ locale, t }: P) {
  const p = (to: string) => localePath(locale, to);
  const s = t.schools;
  return (
    <>
      <PageHead eyebrow={s.eyebrow} title={s.title} lead={s.lead}>
        <div className="actions">
          <Button href={links.schoolsDashboard} soon={t.common.comingSoon}>
            {s.startTrial}
          </Button>
          <Button href={links.schoolsDashboard} variant="outlined" soon={t.common.comingSoon}>
            {s.claim}
          </Button>
        </div>
      </PageHead>
      <section className="section alt">
        <div className="wrap">
          <div className="preview wide">
            <img src="/images/schools-dashboard.png" alt={s.imageAlt} width={2400} height={1490} />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2 className="headline-l">{s.featuresTitle}</h2>
          </div>
          <FeatureGrid items={s.features} />
        </div>
      </section>
      <Split alt wide {...s.directory} image="/images/schools-claim.png" />
      <section className="section tint">
        <div className="wrap">
          <h2 className="headline-l">{s.trial.title}</h2>
          <p className="body-l" style={{ marginTop: 12, maxWidth: 760 }}>
            {s.trial.text}
          </p>
          <div className="actions">
            <Button href={links.schoolsDashboard} soon={t.common.comingSoon}>
              {s.trial.start}
            </Button>
            <Button href={p(pagePaths.pricing)} variant="text">
              {s.trial.pricing}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

export function Pricing({ locale, t }: P) {
  const p = (to: string) => localePath(locale, to);
  const s = t.pricing;
  return (
    <>
      <PageHead eyebrow={s.eyebrow} title={s.title} lead={s.lead} />
      <section className="section alt">
        <div className="wrap plans">
          {s.plans.map((plan) => {
            const featured = plan.id === 'student';
            const href = plan.target === 'schools' ? links.schoolsDashboard : p(pagePaths.getApp);
            return (
              <div className={`card plan${featured ? ' featured' : ''}`} key={plan.id}>
                {featured && <span className="badge">{s.mostChosen}</span>}
                <h2 className="title-l">{plan.name}</h2>
                <div className="price">
                  <strong>{plan.price}</strong>
                  <span className="body-m muted">{plan.period}</span>
                </div>
                <p className="body-m">{plan.text}</p>
                <ul className="points">
                  {plan.points.map((x) => (
                    <li key={x}>
                      <Icon name="check_circle" fill />
                      <span className="body-m">{x}</span>
                    </li>
                  ))}
                </ul>
                <Button href={href} variant={featured ? 'filled' : 'outlined'} soon={href ? undefined : t.common.comingSoon}>
                  {plan.cta}
                </Button>
              </div>
            );
          })}
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2 className="headline-l">{t.common.questions}</h2>
          </div>
          <Faq items={findQuestions(t, s.questions)} openFirst />
        </div>
      </section>
    </>
  );
}

export function GetApp({ locale, t }: P) {
  const p = (to: string) => localePath(locale, to);
  const g = t.getApp;
  return (
    <section className="center-page">
      <div className="wrap" style={{ display: 'grid', gap: 16, justifyItems: 'center' }}>
        <div className="card">
          <img src="/images/logo.png" alt="" width={64} height={64} />
          <h1 className="headline-m">{g.title}</h1>
          <p className="muted">{g.text}</p>
          <div className="actions">
            <StoreButtons t={t} variant="outlined" />
          </div>
        </div>
        <div className="card">
          <h2 className="title-l">{g.schoolsTitle}</h2>
          <p className="muted">{g.schoolsText}</p>
        </div>
        <div className="card">
          <h2 className="title-l">{g.metronomeTitle}</h2>
          <p className="muted">{g.metronomeText}</p>
          <div className="actions">
            <Button href={p(pagePaths.metronome)} variant="outlined">
              {g.metronomeCta}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function NotFound({ locale, t }: P) {
  const p = (to: string) => localePath(locale, to);
  return (
    <section className="center-page">
      <div className="wrap">
        <p className="big-code">{t.notFound.code}</p>
        <h1 className="headline-l" style={{ marginTop: 16 }}>
          {t.notFound.title}
        </h1>
        <p className="muted" style={{ marginTop: 8 }}>
          {t.notFound.text}
        </p>
        <div className="actions">
          <Button href={p('')}>{t.notFound.home}</Button>
          <Button href={p(pagePaths.help)} variant="outlined">
            {t.common.footer.helpCentre}
          </Button>
        </div>
      </div>
    </section>
  );
}
