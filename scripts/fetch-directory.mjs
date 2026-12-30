// Runs before `next build`: downloads every listed school from the API's website export
// (GET /directory/schools, backend/docs/api/README.md in the main repo) into .directory/schools.json,
// which the school pages are built from. DIRECTORY_FILE=<path> uses a local file instead (tests).
// When the download fails (API down, a page failing, a timeout) the build goes on with the last
// download (CI restores it from its cache). With no last download, DIRECTORY_STRICT=1 (set in CI)
// stops the build, so the deployed site keeps its school pages instead of losing them; without it
// (local builds) the site is built without school pages. Only an API that does not have the
// export yet (404) or answers 200 with no schools gives an empty directory on purpose.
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
    let notYet = false;
    for (let page = 0; page < 1000; page++) {
      const url = `${api}/api/v1/directory/schools?limit=500${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ''}`;
      const res = await fetch(url, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(30_000) });
      if (res.status === 404 && page === 0) {
        notYet = true;
        break;
      }
      if (!res.ok) throw new Error(`${url} answered ${res.status}`);
      const body = await res.json();
      if (!Array.isArray(body?.items)) throw new Error(`${url} answered without items`);
      items.push(...body.items);
      cursor = body.next_cursor;
      if (!cursor) break;
    }
    if (notYet && existsSync(out)) console.warn('directory: the API has no export (404); keeping the last download');
    else {
      writeFileSync(out, JSON.stringify({ items, generated_at: notYet ? null : new Date().toISOString() }));
      console.log(notYet ? 'directory: the API has no export yet (404); building without school pages' : `directory: ${items.length} schools`);
    }
  } catch (e) {
    if (existsSync(out)) console.warn(`directory: ${e.message}; keeping the last download`);
    else if (process.env.DIRECTORY_STRICT === '1') {
      console.error(`directory: ${e.message}; no last download, stopping so the live site keeps its school pages`);
      process.exit(1);
    } else {
      writeFileSync(out, JSON.stringify({ items: [], generated_at: null }));
      console.warn(`directory: ${e.message}; building without school pages`);
    }
  }
}
