import { Icon } from '../ui/Icon';
import { Button } from '../ui/Button';
import type { Messages } from '@/i18n/messages';
import { links } from '@/site/links';

export function Points({ items }: { items: string[] }) {
  return (
    <ul className="points">
      {items.map((x) => (
        <li key={x}>
          <Icon name="check_circle" fill />
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}

export function Split(props: {
  eyebrow: string;
  title: string;
  text: string;
  points?: string[];
  image: string;
  imageAlt: string;
  reverse?: boolean;
  wide?: boolean;
  children?: React.ReactNode;
  alt?: boolean;
}) {
  return (
    <section className={props.alt ? 'section alt' : 'section'}>
      <div className={`wrap split reveal${props.reverse ? ' reverse' : ''}`}>
        <div>
          <p className="eyebrow">{props.eyebrow}</p>
          <h2 className="headline-l" style={{ marginTop: 8 }}>
            {props.title}
          </h2>
          <p className="body-l muted" style={{ marginTop: 12 }}>
            {props.text}
          </p>
          {props.points && <Points items={props.points} />}
          {props.children}
        </div>
        <div className={props.wide ? 'preview wide' : 'preview'}>
          <img src={props.image} alt={props.imageAlt} loading="lazy" decoding="async" width={props.wide ? 1144 : 640} height={props.wide ? 864 : 1340} />
        </div>
      </div>
    </section>
  );
}

export function FeatureGrid({ items, cols = 'three' }: { items: { icon: string; title: string; text: string }[]; cols?: 'three' | 'four' }) {
  return (
    <div className={`grid ${cols}`}>
      {items.map((f) => (
        <div className="card reveal" key={f.title}>
          <span className="bubble">
            <Icon name={f.icon} />
          </span>
          <h3 className="title-m">{f.title}</h3>
          <p className="body-m muted">{f.text}</p>
        </div>
      ))}
    </div>
  );
}

type Q = Messages['questions']['groups'][number]['items'][number];

export function findQuestions(t: Messages, ids: string[]): Q[] {
  const all = t.questions.groups.flatMap((g) => g.items);
  return ids.map((id) => {
    const q = all.find((x) => x.id === id);
    if (!q) throw new Error(`Unknown question ${id}`);
    return q;
  });
}

/** Questions as an accordion (WAI-ARIA). The answer slides open like Flutter's ExpansionTile. */
export function Faq({ items, openFirst = false }: { items: Q[]; openFirst?: boolean }) {
  return (
    <div className="faq">
      {items.map((q, i) => {
        const open = openFirst && i === 0;
        return (
          <div key={q.id} id={q.id} className="faq-item" data-toggle-root="" data-open={open ? '' : undefined}>
            <h3 className="faq-q">
              <button type="button" data-toggle="accordion" aria-expanded={open} aria-controls={`${q.id}-answer`} id={`${q.id}-q`}>
                <span>{q.q}</span>
                <Icon name="keyboard_arrow_down" />
              </button>
            </h3>
            <div className="faq-panel" id={`${q.id}-answer`} role="region" aria-labelledby={`${q.id}-q`} inert={!open}>
              <div>
                <p>{q.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function StoreButtons({ t, variant = 'filled' }: { t: Messages; variant?: 'filled' | 'outlined' }) {
  return (
    <>
      <Button href={links.appStore} variant={variant} icon="mobile" soon={t.common.comingSoon}>
        {t.common.appStore}
      </Button>
      <Button href={links.googlePlay} variant={variant} icon="android" soon={t.common.comingSoon}>
        {t.common.googlePlay}
      </Button>
    </>
  );
}

export function PageHead({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead?: string; children?: React.ReactNode }) {
  return (
    <section className="page-head">
      <div className="wrap">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display">{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
