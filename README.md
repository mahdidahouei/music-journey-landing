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

## To do

- App links of the Music Journey app (decided 2026-12-29, `backend/docs/hosting.md` in the main
  repo): with the Flutter sign-in work, add `public/.well-known/apple-app-site-association` and
  `public/.well-known/assetlinks.json` that list only `/open/*` paths (app id `app.musicjourney`),
  and an `/open/...` fallback page: "Open in the app", Google Play and App Store buttons, and for
  school staff a link to the dashboard. Every other page stays in the browser. Check after the
  first deploy that `/.well-known/` is served (Actions deploys skip Jekyll, so dot folders should be).
