// Fails when a text uses symbols typical of generated text (project rule: plain keyboard symbols only),
// or when a language misses a legal document.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const bad = new RegExp('[' + [0x2013, 0x2014, 0x2018, 0x2019, 0x201c, 0x201d, 0x2026, 0x2192, 0x2190, 0xb7, 0x2022, 0xab, 0xbb, 0x2705, 0x2714].map((c) => String.fromCodePoint(c)).join('') + ']', 'u');
const roots = ['src', 'content', 'scripts', '.github'];
const problems = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(ts|tsx|css|md|mjs|yml)$/.test(name)) {
      readFileSync(p, 'utf8').split('\n').forEach((line, i) => {
        if (bad.test(line)) problems.push(`${p}:${i + 1}: ${line.trim().slice(0, 100)}`);
      });
    }
  }
};
roots.filter(existsSync).forEach(walk);

const locales = ['en', 'es', 'nl', 'tr', 'ru', 'fa'];
for (const folder of ['legal', 'legal-metronome']) {
  const want = readdirSync(join('content', folder, 'en'));
  for (const l of locales) for (const f of want) if (!existsSync(join('content', folder, l, f))) problems.push(`missing content/${folder}/${l}/${f}`);
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('Texts use plain symbols, every language has every document.');
