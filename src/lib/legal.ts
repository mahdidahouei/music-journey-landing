import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { marked } from 'marked';
import type { Locale } from '@/i18n/locales';

/** Turns a legal Markdown file (copied from the main repo by `npm run sync:legal`) into HTML. */
export function legalHtml(folder: 'legal' | 'legal-metronome', locale: Locale, file: string): { title: string; html: string } {
  const md = readFileSync(join(process.cwd(), 'content', folder, locale, `${file}.md`), 'utf8');
  const title = md.match(/^# (.+)$/m)?.[1]?.trim() ?? file;
  const body = md.replace(/^# .+\n/m, '');
  let html = marked.parse(body, { async: false, gfm: true, breaks: true }) as string;
  html = html.replace(/<table>([\s\S]*?)<\/table>/g, (_, inner: string) => {
    const heads = [...inner.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((m) => m[1].replace(/<[^>]+>/g, '').replace(/"/g, '&quot;'));
    const withLabels = inner.replace(/<tr>([\s\S]*?)<\/tr>/g, (row: string, cells: string) => {
      let i = 0;
      return `<tr>${cells.replace(/<td([^>]*)>/g, (_m: string, attrs: string) => `<td${attrs} data-label="${heads[i++] ?? ''}">`)}</tr>`;
    });
    return `<div class="table"><table>${withLabels}</table></div>`;
  });
  return { title, html };
}
