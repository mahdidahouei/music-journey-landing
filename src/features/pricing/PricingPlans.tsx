'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { buttonClass } from '@/components/ui/button-class';
import type { Period } from './plans';
import styles from './pricing.module.css';

export type PriceView = {
  period: Period;
  price: string;
  per: string;
  monthly: string | null;
  save: string | null;
  extra: string | null;
};

export type PlanView = {
  id: string;
  name: string;
  text: string;
  points: string[];
  cta: string;
  href: string | null;
  featured: boolean;
  free?: { price: string; note: string };
  prices?: PriceView[];
  trial?: string;
};

export type AudienceView = { id: string; label: string; plans: PlanView[] };

type Labels = {
  audience: string;
  period: string;
  periods: Record<Period, string>;
  saveUpTo: string;
  mostChosen: string;
  comingSoon: string;
};

const periodOrder: Period[] = ['month', 'quarter', 'year'];

/** Arrow keys move between options of a tab list or radio group (WAI-ARIA), in reading order. */
function arrows<T>(e: React.KeyboardEvent, list: T[], current: T, pick: (v: T) => void) {
  const rtl = document.documentElement.dir === 'rtl';
  const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1, ArrowDown: 1, ArrowUp: -1 }[e.key];
  if (!step) return;
  e.preventDefault();
  const next = list[(list.indexOf(current) + step + list.length) % list.length];
  pick(next);
  requestAnimationFrame(() => (e.currentTarget.querySelector('[tabindex="0"]') as HTMLElement | null)?.focus());
}

export function PricingPlans({ audiences, labels }: { audiences: AudienceView[]; labels: Labels }) {
  const ids = audiences.map((a) => a.id);
  const [audience, setAudience] = useState(ids[0]);
  const [period, setPeriod] = useState<Period>('month');

  // The tab follows the address (#teachers), so links from other pages open the right one.
  useEffect(() => {
    const fromHash = () => {
      const id = location.hash.slice(1);
      if (ids.includes(id)) setAudience(id);
    };
    fromHash();
    addEventListener('hashchange', fromHash);
    return () => removeEventListener('hashchange', fromHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const chooseAudience = (id: string) => {
    setAudience(id);
    history.replaceState(null, '', `#${id}`);
  };

  return (
    <div className={styles.root}>
      <div className={styles.controls}>
        <div role="tablist" aria-label={labels.audience} className={styles.tabs} onKeyDown={(e) => arrows(e, ids, audience, chooseAudience)}>
          {audiences.map((a) => (
            <button
              key={a.id}
              type="button"
              role="tab"
              id={`tab-${a.id}`}
              aria-controls={`panel-${a.id}`}
              aria-selected={a.id === audience}
              tabIndex={a.id === audience ? 0 : -1}
              className={`${styles.tab} state`}
              onClick={() => chooseAudience(a.id)}
            >
              {a.label}
            </button>
          ))}
        </div>
        <div role="radiogroup" aria-label={labels.period} className={styles.segmented} onKeyDown={(e) => arrows(e, periodOrder, period, setPeriod)}>
          {periodOrder.map((per) => (
            <button
              key={per}
              type="button"
              role="radio"
              aria-checked={per === period}
              tabIndex={per === period ? 0 : -1}
              className={`${styles.segment} state`}
              onClick={() => setPeriod(per)}
            >
              <svg className={styles.check} viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9.55 17.65 4.4 12.5l1.4-1.4 3.75 3.75 8.65-8.65 1.4 1.4z" />
              </svg>
              {labels.periods[per]}
              {per === 'year' && <span className={styles.chip}>{labels.saveUpTo}</span>}
            </button>
          ))}
        </div>
      </div>

      {audiences.map((a) => (
        <div
          key={a.id}
          role="tabpanel"
          id={`panel-${a.id}`}
          aria-labelledby={`tab-${a.id}`}
          hidden={a.id !== audience}
          className={styles.panel}
          data-count={a.plans.length}
        >
          {a.plans.map((plan) => (
            <article key={plan.id} className={`card ${styles.plan}${plan.featured ? ` ${styles.featured}` : ''}`}>
              <header className={styles.planHead}>
                <h2 className="title-l">{plan.name}</h2>
                {plan.featured && <span className={styles.badge}>{labels.mostChosen}</span>}
              </header>
              <p className="body-m muted">{plan.text}</p>
              {plan.free && (
                <div className={styles.price}>
                  <p>
                    <strong>{plan.free.price}</strong> <span className="body-l muted">{plan.free.note}</span>
                  </p>
                </div>
              )}
              {plan.prices?.map((pr) => (
                <div key={pr.period} className={styles.price} hidden={pr.period !== period}>
                  <p>
                    <strong>{pr.price}</strong> <span className="body-l muted">{pr.per}</span>
                  </p>
                  <p className={styles.sub}>
                    {pr.monthly && <span className="body-m muted">{pr.monthly}</span>}
                    {pr.save && <span className={styles.save}>{pr.save}</span>}
                  </p>
                </div>
              ))}
              {plan.trial && <p className={`body-s muted ${styles.trial}`}>{plan.trial}</p>}
              {plan.prices?.map(
                (pr) =>
                  pr.extra && (
                    <p key={pr.period} className="body-s muted" hidden={pr.period !== period}>
                      {pr.extra}
                    </p>
                  ),
              )}
              <ul className={styles.points}>
                {plan.points.map((x) => (
                  <li key={x}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M9.55 17.65 4.4 12.5l1.4-1.4 3.75 3.75 8.65-8.65 1.4 1.4z" />
                    </svg>
                    <span className="body-m">{x}</span>
                  </li>
                ))}
              </ul>
              {plan.href ? (
                <Link href={plan.href} className={buttonClass(plan.featured ? 'filled' : 'outlined', styles.cta)}>
                  {plan.cta}
                </Link>
              ) : (
                <span className={buttonClass(plan.featured ? 'filled' : 'outlined', styles.cta)} aria-disabled="true">
                  {plan.cta} <span className="btn-soon">({labels.comingSoon})</span>
                </span>
              )}
            </article>
          ))}
        </div>
      ))}
    </div>
  );
}
