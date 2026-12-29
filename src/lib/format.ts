import type { Locale } from '@/i18n/locales';

const formats = new Map<string, Intl.NumberFormat>();

/** A price in euros the way the language writes it, always with Latin digits (design-system.md). */
export function euros(amount: number, locale: Locale): string {
  const whole = Number.isInteger(amount);
  const key = `${locale}:${whole}`;
  let f = formats.get(key);
  if (!f) {
    f = new Intl.NumberFormat(`${locale}-u-nu-latn`, {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: whole ? 0 : 2,
      maximumFractionDigits: 2,
    });
    formats.set(key, f);
  }
  return f.format(amount);
}

/** Fills `{name}` placeholders in a text. */
export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? `{${k}}`));
