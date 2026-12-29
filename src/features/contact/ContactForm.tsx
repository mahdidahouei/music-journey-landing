'use client';

import { useId, useState } from 'react';
import Link from 'next/link';
import { buttonClass } from '@/components/ui/button-class';
import type { Locale } from '@/i18n/locales';
import type { Messages } from '@/i18n/messages';
import { apiUrl } from '@/site/config';
import { links } from '@/site/links';
import styles from './contact.module.css';

type State = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'error'; reason: 'invalid' | 'tooMany' | 'failed' };

/**
 * Sends the message to the API (`POST /contact`), which mails it to support with the visitor as
 * Reply-To. Nothing is stored. A hidden field catches simple bots.
 */
export function ContactForm({ t, locale, privacyHref }: { t: Messages; locale: Locale; privacyHref: string }) {
  const c = t.contact;
  const id = useId();
  const [state, setState] = useState<State>({ kind: 'idle' });

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const body = {
      name: String(d.get('name') ?? '').trim() || undefined,
      email: String(d.get('email') ?? '').trim(),
      topic: String(d.get('topic') ?? 'other'),
      message: String(d.get('message') ?? '').trim(),
      website: String(d.get('website') ?? '') || undefined,
      locale,
    };
    setState({ kind: 'sending' });
    try {
      const res = await fetch(`${apiUrl}/api/v1/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept-Language': locale },
        body: JSON.stringify(body),
      });
      if (res.ok) {
        form.reset();
        setState({ kind: 'sent' });
      } else setState({ kind: 'error', reason: res.status === 400 ? 'invalid' : res.status === 429 ? 'tooMany' : 'failed' });
    } catch {
      setState({ kind: 'error', reason: 'failed' });
    }
  }

  if (state.kind === 'sent') {
    return (
      <div className={styles.sent} role="status">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m10.6 16.6 7.05-7.05-1.4-1.4-5.65 5.65-2.85-2.85-1.4 1.4zM12 22q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9 2 12t.788-3.9 2.137-3.175T8.1 2.788 12 2t3.9.788 3.175 2.137T21.213 8.1 22 12t-.788 3.9-2.137 3.175-3.175 2.138T12 22" />
        </svg>
        <h2 className="headline-s">{c.sentTitle}</h2>
        <p className="body-l muted">{c.sentText}</p>
        <button type="button" className={buttonClass('outlined')} onClick={() => setState({ kind: 'idle' })}>
          {c.another}
        </button>
      </div>
    );
  }

  const error = state.kind === 'error' ? state.reason : null;
  const errorText = error === 'invalid' ? c.errorInvalid : error === 'tooMany' ? c.errorTooMany : c.errorFailed;

  return (
    <form className={styles.form} onSubmit={send} noValidate={false}>
      <div className={styles.field}>
        <input id={`${id}-name`} name="name" autoComplete="name" maxLength={100} placeholder=" " />
        <label htmlFor={`${id}-name`}>
          {c.name} <span className={styles.optional}>({c.optional})</span>
        </label>
      </div>
      <div className={styles.field}>
        <input id={`${id}-email`} name="email" type="email" autoComplete="email" required maxLength={254} placeholder=" " aria-describedby={`${id}-email-help`} />
        <label htmlFor={`${id}-email`}>{c.email}</label>
        <p id={`${id}-email-help`} className={styles.help}>
          {c.emailHelp}
        </p>
      </div>
      <div className={`${styles.field} ${styles.select}`}>
        <select id={`${id}-topic`} name="topic" defaultValue="app">
          {c.topics.map((x) => (
            <option key={x.value} value={x.value}>
              {x.label}
            </option>
          ))}
        </select>
        <label htmlFor={`${id}-topic`}>{c.topic}</label>
        <svg className={styles.arrow} viewBox="0 0 24 24" aria-hidden="true">
          <path d="m12 15.4-6-6L7.4 8l4.6 4.6L16.6 8 18 9.4z" />
        </svg>
      </div>
      <div className={styles.field}>
        <textarea id={`${id}-message`} name="message" required minLength={10} maxLength={5000} placeholder=" " aria-describedby={`${id}-message-help`} />
        <label htmlFor={`${id}-message`}>{c.message}</label>
        <p id={`${id}-message-help`} className={styles.help}>
          {c.messageHelp}
        </p>
      </div>
      {/* Left empty by people; bots fill it in. */}
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {error && (
        <div className={styles.error} role="alert">
          <p className="title-m">{errorText}</p>
          {error !== 'invalid' && (
            <p className="body-m">
              {c.errorFallback} <a href={`mailto:${links.support}`}>{links.support}</a>
            </p>
          )}
        </div>
      )}
      <p className="body-m muted">
        {c.note} <Link href={privacyHref}>{t.legal.docs.privacy.title}</Link>.
      </p>
      <div>
        <button className={buttonClass('filled', 'btn-large')} type="submit" disabled={state.kind === 'sending'}>
          {state.kind === 'sending' ? <span className={styles.spinner} aria-hidden="true" /> : null}
          {state.kind === 'sending' ? c.sending : c.send}
        </button>
      </div>
    </form>
  );
}
