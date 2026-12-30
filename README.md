# Music Journey website (musicjourney.app)

The public website: home, the three audience pages, pricing, help, questions and answers, contact,
the Metronome page, and every legal document, in English, Español, Nederlands, Türkçe, Русский and
فارسی (right to left). Next.js, exported as static files and served by GitHub Pages.

Design: Figma "Music Journey Website" (W00 to W33) and the Metronome file, page "Website" (W40).
Rules: `backend/docs/design/design-system.md` and `products.md` section 10 in the main repo.

## Commands

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static site in out/
npm start            # serve out/ on http://localhost:4321
npm run check        # plain symbols only, every language has every legal document
npm run lint         # type check (also checks every language has every text)
npm run sync:legal   # copy ../legal (main repo, the source of truth) into content/
```

## How it is built

- One catch-all route (`src/app/[[...slug]]`) renders every page. English is at the root
  (`/terms/`), the other languages under their code (`/nl/terms/`). Routes: `src/site/pages.ts`.
- Texts: `src/i18n/messages/<lang>.ts`, one object per language with the same shape as `en.ts`.
- Legal pages are rendered from Markdown in `content/legal/<lang>/` and
  `content/legal-metronome/<lang>/`. Never edit them here: change `legal/` in the main repo, run
  `npm run sync:legal`, commit both.
- Links to the stores and the Schools dashboard are in `src/site/links.ts`. `null` shows
  "Coming soon"; set the address when a product goes live.
- Code layout: `src/app` (route, layout, sitemap, robots), `src/components/{ui,layout,sections,pages}`,
  `src/features/{pricing,contact}` (each with its own CSS module), `src/styles` (Material 3 tokens,
  base, shared components), `src/lib` (formatting, motion).
- Everything is rendered on the server at build time. Client code is small: `Interactions` (one
  delegated listener that animates every menu, the drawer and the questions), the pricing tabs and
  the contact form. Internal links use `next/link`; language links are full page loads so the
  browser can play the language flip.
- Motion follows Material 3 tokens (`src/styles/tokens.css`). Switching between a left-to-right and
  a right-to-left language turns the page over like a card, the same spring and duration as the
  Metronome app (`src/lib/motion/flip.ts`, cross-document view transitions; browsers without them
  just load the page).
- Prices: `src/features/pricing/plans.ts`, the launch values of `premium.md` section 3.
- No cookies, no analytics, no requests to other sites except our own API for the contact form
  (fonts and icons are built in). The chosen language is kept in `localStorage` only.
- The contact form posts to `https://api.musicjourney.app/api/v1/contact`, which mails support.
  Try it against a local server with `NEXT_PUBLIC_API_URL=http://localhost:3001 npm run dev`.
- Old landing page: `archive/old-landing/` and the git tag `old-landing-2026`.

## Deploy

Every push to `main` builds and deploys with GitHub Actions (`.github/workflows/deploy.yml`).
One-time setting: repository Settings, Pages, Source = "GitHub Actions". The custom domain comes
from `public/CNAME`.

## School pages, email settings, free plans

- **School pages** (`/schools/`, `/schools/<country>/<city>/`, `/schools/<country>/<city>/<slug>/`,
  every language): `npm run build` first runs `scripts/fetch-directory.mjs`, which downloads the
  API's `GET /api/v1/directory/schools` into `.directory/schools.json` (not committed). The pages,
  their JSON-LD (LocalBusiness + EducationalOrganization with rating and newest reviews) and the
  sitemap entries are made from it. If the download fails the build keeps the last download (CI
  keeps it in an `actions/cache` entry). With no last download, CI (`DIRECTORY_STRICT=1`) fails the
  build so the live site keeps its school pages; local builds go on without school pages. An API
  without the export (404) or with zero schools gives no school pages on purpose. Websites that are
  not `http(s)://` links are left out. `DIRECTORY_FILE=scripts/fixtures/directory-sample.json npm run build`
  builds with two sample schools. The site rebuilds once a day (schedule in `deploy.yml`).
- **Email settings** (`/<lang>/email-settings?token=`, also `/en/...`): W33, the page every
  notification email links to. Reads `GET /email-settings`, saves with `POST /email-settings` and
  `POST /email-settings/mode`. An email's own "turn off" link (`&off=1`) starts that switch off
  (saved on Save); the token is removed from the address bar once read. Never indexed, never in the
  sitemap. Kind names come from the app
  texts (`src/features/email/names.ts`).
- **Request a plan for free** (W34): a dialog on Pricing that says where to ask (app or dashboard).

## App links (`/open/`)

The Music Journey app opens every `https://musicjourney.app/open/...` link itself (sign-in links,
invitations, later notification links; `backend/docs/hosting.md` in the main repo). Every other page
stays in the browser.

- `public/.well-known/assetlinks.json` (Android): only `app.musicjourney`, for now with the debug
  key's SHA-256 (release builds are still signed with the debug key). **Before the first Play
  release replace the debug SHA-256 with the upload key's and the Play app signing key's SHA-256**
  (Play Console, Test and release, App integrity). The test build `app.musicjourney.test` opens
  links on `test.musicjourney.app` only (each deployment's links live on its own website), so its
  entry (package `app.musicjourney.test`, debug SHA-256) belongs in
  `test.musicjourney.app/.well-known/assetlinks.json` once the test website exists, never here:
  a test build next to the real app would otherwise take production sign-in links.
  `npm run build` fails if another package is listed here.
- `public/.well-known/apple-app-site-association` (iOS): only `/open/*`. `TEAM_ID` is a
  placeholder: replace it with the Apple developer team id once the Apple account exists. GitHub
  Pages serves this file (no extension) as `application/octet-stream`; Apple's CDN accepts that, it
  only needs HTTPS without redirects.
- `public/.nojekyll`: nothing runs Jekyll today (Actions deploy), it keeps the dot folder safe if
  that ever changes. `actions/upload-pages-artifact@v3` packs dot folders; v4 leaves them out
  unless `include-hidden-files` is set, so check this before upgrading it.
- `/open/`, `/open/auth/callback/` and `/open/invite/` (every language) are the fallback page shown
  when the app is not installed: "Open Music Journey" (Android: an intent to `app.musicjourney`,
  iOS: the `musicjourney://` scheme, computers: a hint to use the phone), store buttons, and a link
  to the Schools dashboard for school staff. Any other `/open/...` address lands on the 404 page,
  which sends it to `/open/?link=<the link>`. These pages are not in the sitemap and not indexed.
- `npm run build` checks all of this (`scripts/postbuild.mjs`): the files, the pages, and the inline
  scripts run with a fake browser.
- The admin app's links (`admin.musicjourney.app/.well-known`) are served by the admin web build,
  not by this site.

## To do

- After the next deploy, check that `https://musicjourney.app/.well-known/assetlinks.json` and
  `/.well-known/apple-app-site-association` answer 200 (Google's Statement List tester, Apple's
  `app-site-association.cdn-apple.com/a/v1/musicjourney.app`).
- App links: the release SHA-256 values and the Apple team id (section above); set
  `links.schoolsDashboard` when `schools.musicjourney.app` is live.
