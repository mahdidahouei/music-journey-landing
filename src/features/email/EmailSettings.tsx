'use client';

import { useEffect, useState } from 'react';
import { buttonClass } from '@/components/ui/button-class';
import type { Locale } from '@/i18n/locales';
import type { Messages } from '@/i18n/messages';
import { fill } from '@/lib/format';
import { apiUrl } from '@/site/config';
import styles from './email.module.css';

type Type = { type: string; category: string; email: boolean };
type Settings = { email: string; email_mode: 'instant' | 'daily'; token_type: string; types: Type[] };
type State =
  | { kind: 'loading' }
  | { kind: 'invalid' }
  | { kind: 'ready'; data: Settings; on: Record<string, boolean>; mode: Settings['email_mode']; note: 'saved' | 'failed' | 'allOff' | null; busy: boolean };

/** Order of the groups, as in the app's notification settings. */
const categoryOrder = ['practice', 'lessons', 'homework', 'family', 'teaching', 'school', 'payments', 'discover', 'news', 'account', 'admin'];

/**
 * W33: the email switches of the person in a signed email link (GET /email-settings?token=).
 * Loading never changes anything (mail scanners open links); only Save and "Turn off all emails"
 * do. A link from one email shows and changes only that email's kind; with `&off=1` (the email's
 * own "turn off" link) its switch starts off, saved only when the person presses Save. The token
 * is taken out of the address bar once read, so it does not stay in history or get shared.
 */
export function EmailSettings({ texts: e, names, locale }: { texts: Messages['emailSettings']; names: { categories: Record<string, string>; types: Record<string, string> }; locale: Locale }) {
  const [token, setToken] = useState<string | null>(null);
  const [state, setState] = useState<State>({ kind: 'loading' });

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tk = params.get('token');
    const off = params.get('off') === '1';
    setToken(tk);
    if (tk) {
      try {
        history.replaceState(history.state, '', location.pathname + location.hash);
      } catch {
        // Some browsers block it in private modes; the page works the same.
      }
    }
    if (!tk) {
      setState({ kind: 'invalid' });
      return;
    }
    let live = true;
    fetch(`${apiUrl}/api/v1/email-settings?token=${encodeURIComponent(tk)}`, { headers: { Accept: 'application/json', 'Accept-Language': locale } })
      .then(async (res) => {
        if (!live) return;
        if (!res.ok) return setState({ kind: 'invalid' });
        const data = (await res.json()) as Settings;
        const on = Object.fromEntries(data.types.map((x) => [x.type, x.email]));
        if (off && data.token_type !== 'all') on[data.token_type] = false;
        setState({ kind: 'ready', data, on, mode: data.email_mode ?? 'instant', note: null, busy: false });
      })
      .catch(() => live && setState({ kind: 'invalid' }));
    return () => {
      live = false;
    };
  }, [locale]);

  if (state.kind === 'loading') return <p className="body-l muted" role="status">{e.loading}</p>;
  if (state.kind === 'invalid' || !token) {
    return (
      <div className="card">
        <h2 className="title-l">{e.invalidTitle}</h2>
        <p className="body-m muted">{e.invalidText}</p>
      </div>
    );
  }

  const { data, on, mode } = state;
  const single = data.token_type !== 'all';
  const shown = single ? data.types.filter((x) => x.type === data.token_type) : data.types;
  const typeName = (type: string) => names.types[type] ?? type;
  const post = (path: string, body: object) =>
    fetch(`${apiUrl}/api/v1/${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept-Language': locale }, body: JSON.stringify({ token, ...body }) }).then((r) => {
      if (!r.ok) throw new Error(String(r.status));
    });

  async function save() {
    if (state.kind !== 'ready') return;
    setState({ ...state, busy: true, note: null });
    try {
      for (const x of shown) if (on[x.type] !== x.email) await post('email-settings', { type: x.type, email: on[x.type] });
      if (!single && mode !== data.email_mode) await post('email-settings/mode', { email_mode: mode });
      const next = { ...data, email_mode: mode, types: data.types.map((x) => ({ ...x, email: on[x.type] ?? x.email })) };
      setState({ ...state, data: next, busy: false, note: 'saved' });
    } catch {
      setState({ ...state, busy: false, note: 'failed' });
    }
  }

  async function allOff() {
    if (state.kind !== 'ready') return;
    setState({ ...state, busy: true, note: null });
    try {
      await post('email-settings', { type: 'all', email: false });
      const off = Object.fromEntries(data.types.map((x) => [x.type, false]));
      setState({ ...state, data: { ...data, types: data.types.map((x) => ({ ...x, email: false })) }, on: off, busy: false, note: 'allOff' });
    } catch {
      setState({ ...state, busy: false, note: 'failed' });
    }
  }

  const groups = categoryOrder
    .concat([...new Set(shown.map((x) => x.category))].filter((c) => !categoryOrder.includes(c)))
    .map((c) => ({ c, items: shown.filter((x) => x.category === c) }))
    .filter((g) => g.items.length > 0);
  const savedText = single && !on[data.token_type] ? fill(e.offDone, { type: typeName(data.token_type) }) : e.saved;
  const note = state.note === 'saved' ? savedText : state.note === 'allOff' ? e.allOff : state.note === 'failed' ? e.failed : null;

  return (
    <div className={styles.page}>
      <p className="body-l muted">{fill(e.intro, { email: data.email })}</p>
      {single && <p className={`body-m ${styles.hint}`}>{fill(e.onlyThis, { type: typeName(data.token_type) })}</p>}
      {groups.map((g) => (
        <fieldset key={g.c} className={styles.group}>
          <legend className="title-m">{names.categories[g.c] ?? e.other}</legend>
          {g.items.map((x) => (
            <label key={x.type} className={styles.row}>
              <span className="body-l">{typeName(x.type)}</span>
              <input
                type="checkbox"
                role="switch"
                className={styles.switch}
                checked={on[x.type] ?? false}
                disabled={state.busy}
                onChange={(ev) => setState({ ...state, on: { ...on, [x.type]: ev.target.checked }, note: null })}
              />
            </label>
          ))}
        </fieldset>
      ))}
      {!single && (
        <fieldset className={styles.group}>
          <legend className="title-m">{e.howOften}</legend>
          {(['instant', 'daily'] as const).map((m) => (
            <label key={m} className={styles.row}>
              <span className="body-l">{e[m]}</span>
              <input type="radio" name="email-mode" value={m} checked={mode === m} disabled={state.busy} onChange={() => setState({ ...state, mode: m, note: null })} />
            </label>
          ))}
        </fieldset>
      )}
      {note && (
        <p className={state.note === 'failed' ? styles.error : styles.ok} role={state.note === 'failed' ? 'alert' : 'status'}>
          {note}
        </p>
      )}
      <div className="actions">
        <button type="button" className={buttonClass('filled', 'btn-large')} disabled={state.busy} onClick={() => void save()}>
          {e.save}
        </button>
        {!single && (
          <button type="button" className={buttonClass('outlined', 'btn-large')} disabled={state.busy} onClick={() => void allOff()}>
            {e.offAll}
          </button>
        )}
      </div>
      <p className="body-m muted">{e.always}</p>
    </div>
  );
}
