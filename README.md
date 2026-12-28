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
- No cookies, no analytics, no requests to other sites (fonts and icons are built in).
  The chosen language is kept in `localStorage` only.
- The contact form opens the visitor's email app (no server).
- Old landing page: `archive/old-landing/` and the git tag `old-landing-2026`.

## Deploy

Every push to `main` builds and deploys with GitHub Actions (`.github/workflows/deploy.yml`).
One-time setting: repository Settings, Pages, Source = "GitHub Actions". The custom domain comes
from `public/CNAME`.
