'use client';

import { useEffect } from 'react';

/**
 * Motion and behaviour for every `<details data-motion>` on the page: menus, the navigation drawer
 * and the questions. The markup works without script (plain details); this adds Material 3 motion
 * on open and close, closes menus on an outside click and Escape, and keeps one menu open at a
 * time. One delegated listener for the whole page, so nothing is hydrated per item.
 *
 * Kinds: `menu` (fades and grows from its edge), `drawer` (slides in from the start edge over a
 * scrim), `disclosure` (the answer grows to its height).
 */

type Kind = 'menu' | 'drawer' | 'disclosure';

const running = new WeakMap<HTMLDetailsElement, Animation[]>();
const closing = new WeakSet<HTMLDetailsElement>();

const token = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
const ms = (name: string) => parseFloat(token(name)) || 0;

function animate(d: HTMLDetailsElement, opening: boolean): Animation[] {
  const kind = d.dataset.motion as Kind;
  const timing: KeyframeAnimationOptions = opening
    ? { duration: ms('--motion-medium'), easing: token('--ease-emphasized-decelerate') }
    : { duration: ms('--motion-short'), easing: token('--ease-emphasized-accelerate'), fill: 'forwards' };
  const play = (el: Element | null, frames: Keyframe[], options = timing) =>
    el ? [el.animate(opening ? frames : [...frames].reverse(), options)] : [];

  if (kind === 'menu') {
    const up = d.dataset.placement === 'top';
    return play(d.querySelector('.menu-panel'), [
      { opacity: 0, transform: `translateY(${up ? 4 : -4}px) scaleY(0.85)` },
      { opacity: 1, transform: 'none' },
    ]);
  }
  if (kind === 'drawer') {
    const rtl = document.documentElement.dir === 'rtl';
    return [
      ...play(d.querySelector('.drawer-panel'), [{ transform: `translateX(${rtl ? 100 : -100}%)` }, { transform: 'none' }]),
      ...play(d.querySelector('.drawer-scrim'), [{ opacity: 0 }, { opacity: 1 }]),
    ];
  }
  const panel = d.querySelector(':scope > .faq-answer');
  if (!panel) return [];
  return play(panel, [{ height: '0px', opacity: 0 }, { height: `${panel.scrollHeight}px`, opacity: 1 }], {
    duration: ms('--motion-medium'),
    easing: token('--ease-standard'),
    fill: opening ? 'none' : 'forwards',
  });
}

function open(d: HTMLDetailsElement) {
  running.get(d)?.forEach((a) => a.cancel());
  closing.delete(d);
  d.open = true;
  running.set(d, animate(d, true));
}

function close(d: HTMLDetailsElement) {
  if (!d.open || closing.has(d)) return;
  running.get(d)?.forEach((a) => a.cancel());
  closing.add(d);
  const list = animate(d, false);
  running.set(d, list);
  Promise.all(list.map((a) => a.finished))
    .then(() => {
      d.open = false;
      list.forEach((a) => a.cancel());
    })
    .catch(() => {}) // cancelled because it was opened again meanwhile
    .finally(() => closing.delete(d));
}

const openMenus = () => [...document.querySelectorAll<HTMLDetailsElement>('details[data-motion="menu"][open], details[data-motion="drawer"][open]')];

export function Interactions() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      const summary = target?.closest('summary');
      const details = summary?.parentElement;
      if (summary && details instanceof HTMLDetailsElement && details.dataset.motion) {
        e.preventDefault();
        if (details.open && !closing.has(details)) {
          close(details);
          return;
        }
        if (details.dataset.motion !== 'disclosure') openMenus().filter((m) => m !== details).forEach(close);
        open(details);
        return;
      }
      // A click outside a menu, on the scrim, or on a link inside it closes it.
      for (const m of openMenus()) {
        if (!target || !m.contains(target) || target.closest('.drawer-scrim, a')) close(m);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      for (const m of openMenus()) {
        close(m);
        m.querySelector('summary')?.focus();
      }
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);
  return null;
}
