'use client';

import { useRef } from 'react';
import { buttonClass } from '@/components/ui/button-class';
import styles from './pricing.module.css';

type Texts = {
  button: string;
  title: string;
  peopleTitle: string;
  peopleText: string;
  schoolsTitle: string;
  schoolsText: string;
  nextTitle: string;
  nextText: string;
  note: string;
  termsLink: string;
  openDashboard: string;
  openApp: string;
  close: string;
};

/**
 * W34 "Request a plan for free": says where to ask (the app for students and teachers, the
 * dashboard for schools) and what happens next. Requests need a signed-in account, so nothing is
 * sent from the website. A native dialog: Esc and the Close button close it, focus comes back.
 */
export function FreePlanDialog({ texts: x, icons, termsHref, appHref, dashboardHref }: { texts: Texts; icons: Record<'gift' | 'person' | 'school' | 'next' | 'close', React.ReactNode>; termsHref: string; appHref: string; dashboardHref: string | null }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className={buttonClass('outlined')} onClick={() => ref.current?.showModal()}>
        {icons.gift}
        {x.button}
      </button>
      <dialog
        ref={ref}
        className={styles.dialog}
        aria-labelledby="free-plan-title"
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
      >
        <div className={styles.dialogBody}>
          <div className={styles.dialogHead}>
            <h2 id="free-plan-title" className="headline-s">
              {x.title}
            </h2>
            <button type="button" className="iconbtn state" aria-label={x.close} onClick={() => ref.current?.close()}>
              {icons.close}
            </button>
          </div>
          <div className="info">
            {icons.person}
            <div>
              <p className="title-m">{x.peopleTitle}</p>
              <p className="body-m muted">{x.peopleText}</p>
            </div>
          </div>
          <div className="info">
            {icons.school}
            <div>
              <p className="title-m">{x.schoolsTitle}</p>
              <p className="body-m muted">{x.schoolsText}</p>
            </div>
          </div>
          <div className="info">
            {icons.next}
            <div>
              <p className="title-m">{x.nextTitle}</p>
              <p className="body-m muted">{x.nextText}</p>
            </div>
          </div>
          <p className="body-m muted">
            {x.note} <a href={termsHref}>{x.termsLink}</a>.
          </p>
          <div className="actions" style={{ marginTop: 8 }}>
            {dashboardHref && (
              <a className={buttonClass('outlined')} href={dashboardHref} rel="noopener">
                {x.openDashboard}
              </a>
            )}
            <a className={buttonClass('filled')} href={appHref}>
              {x.openApp}
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
