// Runs after `next build`: GitHub Pages files and checks of the exported site.
import { copyFileSync, existsSync, readFileSync, rmSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const fail = (message) => {
  throw new Error(message);
};

// GitHub Pages serves 404.html for unknown addresses: use our own page (English), not the
// default one that next build writes to out/404/.
if (!existsSync('out/not-found/index.html')) fail('out/not-found/index.html is missing');
copyFileSync('out/not-found/index.html', 'out/404.html');
if (!readFileSync('out/404.html', 'utf8').includes('big-code')) fail('out/404.html is not our 404 page');
// Next's own default page would still answer at /404/ (unstyled, English only, no /open redirect).
rmSync('out/404', { recursive: true, force: true });
if (existsSync('out/404')) fail('out/404/ must not exist');

// Pages that the backend, the apps and the stores link to.
const locales = ['', 'es/', 'nl/', 'tr/', 'ru/', 'fa/'];
for (const l of locales) {
  for (const page of ['terms', 'privacy', 'open', 'open/auth/callback', 'open/invite', 'email-settings', 'schools']) {
    if (!existsSync(`out/${l}${page}/index.html`)) fail(`out/${l}${page}/index.html is missing`);
  }
}
// The notification emails link to /en/email-settings too (backend notifications.service.ts).
if (!existsSync('out/en/email-settings/index.html')) fail('out/en/email-settings/index.html is missing');
if (!readFileSync('out/email-settings/index.html', 'utf8').includes('noindex')) fail('email-settings must not be indexed');
if (readFileSync('out/sitemap.xml', 'utf8').includes('email-settings')) fail('email-settings must not be in the sitemap');
if (!existsSync('out/.nojekyll')) fail('out/.nojekyll is missing');

// App link files (backend/docs/hosting.md in the main repo): only /open/* opens the app.
const assetlinks = JSON.parse(readFileSync('out/.well-known/assetlinks.json', 'utf8'));
const packages = assetlinks.map((s) => s.target.package_name);
if (!packages.includes('app.musicjourney')) fail('assetlinks.json misses app.musicjourney');
// Each deployment's links live on its own website: the test build (app.musicjourney.test)
// verifies test.musicjourney.app, never production links.
if (packages.some((p) => p !== 'app.musicjourney')) fail('assetlinks.json must list only app.musicjourney');
for (const s of assetlinks) {
  if (!s.relation.includes('delegate_permission/common.handle_all_urls')) fail('assetlinks.json: wrong relation');
  for (const f of s.target.sha256_cert_fingerprints) if (!/^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(f)) fail(`assetlinks.json: bad fingerprint ${f}`);
}
const aasa = JSON.parse(readFileSync('out/.well-known/apple-app-site-association', 'utf8'));
for (const d of aasa.applinks.details) {
  const paths = [...d.components.map((c) => c['/']), ...d.paths];
  if (paths.some((p) => p !== '/open/*')) fail('apple-app-site-association must list only /open/*');
  if (!d.appIDs.every((id) => id.endsWith('.app.musicjourney'))) fail('apple-app-site-association: wrong app id');
}

// The inline scripts of the fallback page and the 404 page, run with a fake browser.
const inlineScripts = (file) => [...readFileSync(file, 'utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
const pick = (file, marker) => inlineScripts(file).find((s) => s.includes(marker)) ?? fail(`${file}: script with ${marker} missing`);

function runOpen(file, { path, search = '', ua }) {
  const el = () => ({ hidden: true, href: '#' });
  const button = { ...el(), parentNode: el() };
  const hint = el();
  const context = {
    document: { getElementById: (id) => (id === 'open-app' ? button : id === 'open-hint' ? hint : null) },
    navigator: { userAgent: ua, platform: '', maxTouchPoints: 0 },
    location: { pathname: path, search },
    URLSearchParams,
  };
  runInNewContext(pick(file, 'open-app'), context);
  return { button, hint };
}

const android = 'Mozilla/5.0 (Linux; Android 15) Chrome/140 Mobile';
const iphone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) Safari';
const mac = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 15_0) Safari';
const expect = (got, want, what) => {
  if (got !== want) fail(`${what}: got ${got}, want ${want}`);
};

let r = runOpen('out/nl/open/auth/callback/index.html', { path: '/nl/open/auth/callback/', search: '?code=abc&state=x', ua: android });
expect(r.button.href, 'intent://musicjourney.app/open/auth/callback?code=abc&state=x#Intent;scheme=https;package=app.musicjourney;end', 'android sign-in link');
expect(r.button.parentNode.hidden, false, 'android button shown');
r = runOpen('out/open/invite/index.html', { path: '/open/invite/', search: '?token=t1', ua: iphone });
expect(r.button.href, 'musicjourney://app/invite?token=t1', 'ios invite link');
r = runOpen('out/open/invite/index.html', { path: '/open/invite/', search: '?token=t1', ua: mac });
expect(r.button.parentNode.hidden, true, 'computer: no button');
expect(r.hint.hidden, false, 'computer: hint shown');
r = runOpen('out/fa/open/index.html', { path: '/fa/open/', search: '?link=' + encodeURIComponent('/open/lessons/42?x=1'), ua: android });
expect(r.button.href, 'intent://musicjourney.app/open/lessons/42?x=1#Intent;scheme=https;package=app.musicjourney;end', 'android unknown link');
r = runOpen('out/open/index.html', { path: '/open/', search: '?link=' + encodeURIComponent('/open/x#Intent;package=evil;end'), ua: android });
if (r.button.href.includes('evil')) fail('a link with # must not reach the intent');

function runRedirect(path, search = '') {
  let to = null;
  runInNewContext(pick('out/404.html', 'link='), { location: { pathname: path, search, replace: (u) => (to = u) } });
  return to;
}
expect(runRedirect('/open/lessons/42', '?x=1'), '/open/?link=' + encodeURIComponent('/open/lessons/42?x=1'), '404 redirect');
expect(runRedirect('/ru/open/a/b'), '/ru/open/?link=' + encodeURIComponent('/open/a/b'), '404 redirect with language');
expect(runRedirect('/nope/'), null, '404 without /open');
expect(runRedirect('/opener/'), null, '404 for /opener');

// Language redirect of every page: an English page opens in the saved language, once (on the
// English 404 page at /nl/... it must not add the language again and loop).
function runLanguage(path, saved) {
  let to = null;
  const store = { getItem: (k) => (k === 'mj-lang' ? saved : null), setItem() {}, removeItem() {} };
  const context = {
    document: { documentElement: { lang: 'en', dir: 'ltr' }, addEventListener() {} },
    addEventListener() {},
    localStorage: store,
    sessionStorage: store,
    navigator: { languages: ['en'] },
    location: { pathname: path, search: '', hash: '', replace: (u) => (to = u) },
  };
  runInNewContext(pick('out/404.html', 'mj-lang'), context);
  return to;
}
expect(runLanguage('/terms/', 'nl'), '/nl/terms/', 'language redirect');
expect(runLanguage('/nl/missing/', 'nl'), null, 'no language loop on the 404 page');
expect(runLanguage('/terms/', 'en'), null, 'English stays');

console.log('404.html ready, app link files and /open pages checked.');
