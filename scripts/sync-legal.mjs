// Copies the legal texts from the main repo (../legal, the source of truth) into content/.
// Run after any change there: npm run sync:legal, then commit content/.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const src = process.argv[2] ?? '../legal';
const locales = ['en', 'es', 'nl', 'tr', 'ru', 'fa'];
if (!existsSync(src)) throw new Error(`Legal folder not found: ${src}`);

for (const [from, to] of [
  ['', 'legal'],
  ['metronome', 'legal-metronome'],
]) {
  rmSync(join('content', to), { recursive: true, force: true });
  for (const l of locales) {
    const dir = join(src, from, l);
    if (!existsSync(dir)) continue;
    mkdirSync(join('content', to, l), { recursive: true });
    for (const f of readdirSync(dir).filter((f) => f.endsWith('.md'))) cpSync(join(dir, f), join('content', to, l, f));
  }
}
console.log('Legal texts copied into content/.');
