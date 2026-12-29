'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef } from 'react';

/**
 * Behaviour for every button with `data-toggle` (menus, the navigation drawer, the questions).
 * The button's `aria-expanded` and its container's `data-open` change here; every motion is a
 * CSS transition on `data-open` (src/styles/components.css), so it is the same in every browser
 * and runs on the compositor. One delegated listener for the whole page.
 *
 * - `menu` and `drawer`: one open at a time; close on an outside click, a link inside, Escape.
 * - `accordion`: each question opens and closes on its own; the address (#id) opens one.
 */

type Kind = 'menu' | 'drawer' | 'accordion';

const containerOf = (button: Element) => button.closest('[data-toggle-root]');

function set(button: HTMLElement, open: boolean) {
  const root = containerOf(button);
  button.setAttribute('aria-expanded', String(open));
  if (open) root?.setAttribute('data-open', '');
  else root?.removeAttribute('data-open');
  const panel = document.getElementById(button.getAttribute('aria-controls') ?? '');
  if (panel && button.dataset.toggle === 'accordion') panel.toggleAttribute('inert', !open);
}

// Back and forward keep the place you had on that page; only new navigations start at the top.
let historyMove = false;
if (typeof window !== 'undefined') addEventListener('popstate', () => (historyMove = true));

const openPopups = () => [...document.querySelectorAll<HTMLElement>('[data-toggle="menu"][aria-expanded="true"], [data-toggle="drawer"][aria-expanded="true"]')];

function openFromHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id) return;
  const item = document.getElementById(id);
  const button = item?.querySelector<HTMLElement>('[data-toggle="accordion"]');
  if (button) set(button, true);
}

export function Interactions() {
  const path = usePathname();
  const first = useRef(true);
  // Every page change starts at the very top (Next.js would only bring the changed part into
  // view), unless the address points at a place on the page. A question linked from another page
  // (questions/#cancel) opens after client navigation too.
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (historyMove) {
      historyMove = false;
      return;
    }
    if (location.hash) {
      openFromHash();
      return;
    }
    const top = () => scrollTo({ top: 0, behavior: 'instant' });
    top();
    const frame = requestAnimationFrame(top);
    return () => cancelAnimationFrame(frame);
  }, [path]);
  useEffect(openFromHash, []);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      const button = target?.closest<HTMLElement>('[data-toggle]');
      if (button) {
        const kind = button.dataset.toggle as Kind;
        const open = button.getAttribute('aria-expanded') !== 'true';
        if (kind !== 'accordion') openPopups().filter((b) => b !== button).forEach((b) => set(b, false));
        set(button, open);
        if (open && kind === 'menu' && e.detail === 0) {
          // Opened with the keyboard: move into the menu (WAI-ARIA menu button).
          document.getElementById(button.getAttribute('aria-controls') ?? '')?.querySelector<HTMLElement>('a, button')?.focus();
        }
        return;
      }
      for (const b of openPopups()) {
        const root = containerOf(b);
        if (!target || !root?.contains(target) || target.closest('a, [data-close]')) set(b, false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      for (const b of openPopups()) {
        set(b, false);
        b.focus();
      }
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    addEventListener('hashchange', openFromHash);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
      removeEventListener('hashchange', openFromHash);
    };
  }, []);
  return null;
}
