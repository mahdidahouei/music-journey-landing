import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const cache = new Map<string, string>();

/** Material Symbols Rounded, inlined as SVG at build time (no icon font to download). */
export function Icon({ name, fill = false, flip = false, label, className }: { name: string; fill?: boolean; flip?: boolean; label?: string; className?: string }) {
  const file = `${name}${fill ? '-fill' : ''}`;
  let svg = cache.get(file);
  if (!svg) {
    svg = readFileSync(join(process.cwd(), 'node_modules/@material-symbols/svg-400/rounded', `${file}.svg`), 'utf8');
    cache.set(file, svg);
  }
  return (
    <span
      className={['icon', flip && 'flip', className].filter(Boolean).join(' ')}
      aria-hidden={label ? undefined : true}
      role={label ? 'img' : undefined}
      aria-label={label}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
