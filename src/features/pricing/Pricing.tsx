import Link from 'next/link';
import { Faq, findQuestions, PageHead } from '@/components/sections/Blocks';
import { Icon } from '@/components/ui/Icon';
import { localePath, type Locale } from '@/i18n/locales';
import type { Messages } from '@/i18n/messages';
import { euros, fill } from '@/lib/format';
import { links } from '@/site/links';
import { pagePaths } from '@/site/pages';
import { FreePlanDialog } from './FreePlanDialog';
import { audiences, isPaid, periodMonths, periods, prices, saving, type PlanId } from './plans';
import { PricingPlans, type AudienceView, type PlanView } from './PricingPlans';
import styles from './pricing.module.css';

type P = { locale: Locale; t: Messages };

/**
 * The pricing page: one tab per audience (students and parents, teachers, schools) and a switch
 * for the billing period. Everything is rendered here on the server, in every language; the
 * client part only chooses what is shown.
 */
export function Pricing({ locale, t }: P) {
  const s = t.pricing;
  const p = (to: string) => localePath(locale, to);
  const best = Math.max(...periods.map((per) => saving(prices.student, per)));

  const plan = (id: PlanId, featured: boolean, audience: string): PlanView => {
    const text = s.plans[id];
    const school = audience === 'schools';
    const href = school ? links.schoolsDashboard : p(pagePaths.getApp);
    const base = { id, name: text.name, text: text.text, points: [...text.points], cta: text.cta, href, featured };
    if (!isPaid(id)) return { ...base, free: { price: euros(0, locale), note: s.forever } };
    const list = prices[id];
    return {
      ...base,
      prices: periods.map((per) => {
        const off = saving(list, per);
        return {
          period: per,
          price: euros(list[per], locale),
          per: s.per[per],
          monthly: per === 'month' ? null : fill(s.perMonth, { price: euros(Math.round((list[per] / periodMonths[per]) * 100) / 100, locale) }),
          save: off ? fill(s.save, { n: off }) : null,
          extra: school ? fill(s.extraBranch, { price: euros(prices.branch[per], locale) }) : null,
        };
      }),
      trial: school ? s.trialSchools : s.trialPeople,
    };
  };

  const views: AudienceView[] = audiences.map((a) => ({
    id: a.id,
    label: s.audiences[a.id],
    plans: a.plans.map((id) => plan(id, id === a.featured, a.id)),
  }));

  return (
    <>
      <PageHead eyebrow={s.eyebrow} title={s.title} lead={s.lead} />
      <section className="section alt" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <PricingPlans
            audiences={views}
            labels={{
              audience: s.audienceLabel,
              period: s.periodLabel,
              periods: s.periods,
              saveUpTo: fill(s.saveUpTo, { n: best }),
              mostChosen: s.mostChosen,
              comingSoon: t.common.comingSoon,
            }}
          />
          <div className={styles.footnotes}>
            <div className={`card ${styles.verified}`}>
              <span className="bubble">
                <Icon name="verified" />
              </span>
              <div>
                <h2 className="title-m">{s.verifiedTitle}</h2>
                <p className="body-m muted">{s.verifiedText}</p>
              </div>
            </div>
            <div className={styles.freePlan}>
              <FreePlanDialog
                texts={t.freePlan}
                icons={{
                  gift: <Icon name="volunteer_activism" />,
                  person: <Icon name="person" />,
                  school: <Icon name="apartment" />,
                  next: <Icon name="schedule" />,
                  close: <Icon name="close" />,
                }}
                termsHref={p('premium-terms')}
                appHref={p(pagePaths.getApp)}
                dashboardHref={links.schoolsDashboard}
              />
            </div>
            <p className="body-m muted">
              {s.termsNote} <Link href={p('premium-terms')}>{s.terms}</Link>, <Link href={p('institute-terms')}>{s.schoolTerms}</Link>.
            </p>
            <p className="body-m muted">
              {s.webNote} <Link href={p('refunds')}>{s.refundPolicy}</Link>, <Link href={p('terms')}>{s.termsOfService}</Link>.
            </p>
          </div>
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
