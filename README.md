# Der Ruhe Blatz Motel — therestplace.com (React)

Redesign of the WordPress site therestplace.com as a static, prerendered React site. Every original page URL,
heading (at its original level), paragraph and image is kept; all media is self-hosted in this repo.

**Stack:** React 19 · Vite 8 · React Router 8 · Motion 14 (scroll & page animations) · Lenis (smooth scroll) ·
Fraunces + Manrope (self-hosted variable fonts). No runtime server, no database, no WordPress.

## Develop

```bash
npm install
npm run dev            # http://localhost:5175
npm run build          # client + SSR build, then prerenders every route to dist/<path>/index.html
npm run verify:content # checks all 193 original headings/paragraphs/images are on the built pages
npm run preview
```

Requires Node ≥ 22.22.

## Where things live

| Path | What |
|---|---|
| `src/data/content.js` | All page copy, verbatim from the original site (edit text here) |
| `src/data/site.js` | Phone, email, address, menu, booking link |
| `src/routes.js` | Original URLs, page titles, meta descriptions |
| `src/data/media.json` | Original upload path → optimised WebP files (generated) |
| `public/media/` | Optimised images served by the site |
| `_migration/originals/` | Full-size originals of every upload from the WordPress media library (archive) |
| `_migration/expected-content.json` | Snapshot of the original content used by `verify:content` |
| `scripts/` | Migration pipeline (crawl → dump → download → optimise), prerender, verification, publishing |

## Contact form

Set `VITE_CONTACT_FORM_ENDPOINT` (see `.env.example`; on GitHub: *Settings → Secrets and variables → Actions →
Variables*) to any JSON form endpoint (Formspree, Web3Forms, Basin, …). Without it the form opens the visitor's
email app pre-filled to the motel's address.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`: build → content verification → GitHub Pages.
The site is built for whatever base path Pages uses (`/therestplace-react/` for the project site, `/` once a
custom domain such as therestplace.com is configured). The output in `dist/` also works on any static host.

## Re-running the migration

```bash
npm run migrate:crawl     # HTML, REST JSON, media library list, Elementor CSS (slow origin: ~40 s/request)
npm run migrate:dump      # readable outlines in _migration/content/
npm run migrate:download  # full-size originals
npm run migrate:optimize  # WebP variants + src/data/media.json
```
