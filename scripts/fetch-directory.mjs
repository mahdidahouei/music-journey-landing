// Runs before `next build`: downloads every listed school from the API's website export
// (GET /directory/schools, backend/docs/api/README.md in the main repo) into .directory/schools.json,
// which the school pages are built from. DIRECTORY_FILE=<path> uses a local file instead (tests).
// When the API cannot be reached the build goes on with the last download, or with no school
// pages, so a server problem never stops the website from being published.
import { copyFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';

const out = '.directory/schools.json';
const api = (process.env.NEXT_PUBLIC_API_URL ?? 'https://api.musicjourney.app').replace(/\/+$/, '');
mkdirSync('.directory', { recursive: true });

if (process.env.DIRECTORY_FILE) {
  copyFileSync(process.env.DIRECTORY_FILE, out);
  console.log(`directory: using ${process.env.DIRECTORY_FILE}`);
} else {
  try {
    const items = [];
    let cursor = null;
    for (let page = 0; page < 1000; page++) {
      const url = `${api}/api/v1/directory/schools?limit=500${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ''}`;
      const res = await fetch(url, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(30_000) });
      if (!res.ok) throw new Error(`${url} answered ${res.status}`);
      const body = await res.json();
      items.push(...body.items);
      cursor = body.next_cursor;
      if (!cursor) break;
    }
    writeFileSync(out, JSON.stringify({ items, generated_at: new Date().toISOString() }));
    console.log(`directory: ${items.length} schools`);
  } catch (e) {
    if (existsSync(out)) console.warn(`directory: ${e.message}; keeping the last download`);
    else {
      writeFileSync(out, JSON.stringify({ items: [], generated_at: null }));
      console.warn(`directory: ${e.message}; building without school pages`);
    }
  }
}
