'use client';

import type { Messages } from '@/i18n/messages';

/** No server: the form opens the visitor's email app with the message to support@. */
export function ContactForm({ t, privacyHref }: { t: Messages; privacyHref: string }) {
  const c = t.contact;
  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const name = String(d.get('name') ?? '');
    const topic = String(d.get('topic') ?? '');
    const subject = `${topic}${name ? ` | ${name}` : ''}`;
    const body = String(d.get('message') ?? '');
    window.location.href = `mailto:support@musicjourney.app?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  return (
    <form className="form" onSubmit={send}>
      <div className="field">
        <label htmlFor="c-name">{c.name}</label>
        <input id="c-name" name="name" autoComplete="name" />
      </div>
      <div className="field">
        <label htmlFor="c-topic">{c.topic}</label>
        <select id="c-topic" name="topic">
          {c.topics.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="c-message">{c.message}</label>
        <textarea id="c-message" name="message" required />
      </div>
      <p className="body-m muted">
        {c.note} <a href={privacyHref}>{t.legal.docs.privacy.title}</a>
      </p>
      <div>
        <button className="btn btn-filled" type="submit">
          {c.send}
        </button>
      </div>
    </form>
  );
}
