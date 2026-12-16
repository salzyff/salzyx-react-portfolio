# Salam Akapo — Portfolio

Source for the personal portfolio of **Salam Akapo**, a full-stack web developer in Lagos, Nigeria.

Live site: [www.salamakapo.com.ng](https://www.salamakapo.com.ng/)

The site presents 14 real projects — 6 featured builds and an 8-project archive — across commerce, school and business software, brand sites and interactive experiments. Each card opens a case study covering the problem, what was built, the stack, the project's honest status and any public links.

## Design

- **Editorial, paper-and-ink identity.** Warm paper background, ink sections, a cobalt contact band and a small peach accent. Hairline rules, numbered sections, square corners and circular arrow controls replace generic cards and gradients.
- **Typography-led.** Self-hosted [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (variable), [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) (italic) and [DM Mono](https://fonts.google.com/specimen/DM+Mono). No external font requests at runtime.
- **Real assets only.** Project screenshots come from the actual builds. Tallyra and Sellora are still in development and have no public screenshots, so they use typographic title plates instead of mocked-up UI.
- **Motion with restraint.** Scroll reveals, active-section navigation and hover states all respect `prefers-reduced-motion`.

## Selected work

| # | Project | Category | Status | Link |
| --- | --- | --- | --- | --- |
| 01 | Klasora | Applications | Live portal | [Open portal](https://klasora-three.vercel.app/) |
| 02 | Tallyra | Applications | In development | — |
| 03 | Sellora | Commerce | In development | — |
| 04 | Blaykik Store | Commerce | Live demo | [Visit storefront](https://blaykik-store.vercel.app/) |
| 05 | Ceeyline | Commerce | Deployment paused | — |
| 06 | Ceeydrip Jewelry | Commerce | Deployment paused | [Source](https://github.com/salzyff/Ceeydrip) |
| 07 | Jewellery Atelier | Experiments | No public demo | — |
| 08 | Plan B | Applications | Live demo | [Visit Plan B](https://amazonhackathon.vercel.app/) |
| 09 | SafeSpace | Applications | Live demo | [Try SafeSpace](https://safespace-seven-delta.vercel.app/) |
| 10 | Study AI | Applications | Live | [Visit Study AI](https://www.studyai.name.ng) |
| 11 | WAYPOINT | Applications | Live demo | [Visit WAYPOINT](https://waypointdemo.vercel.app) |
| 12 | WearAyo | Commerce | Live demo | [Visit website](https://wearayo.vercel.app) |
| 13 | Burry Couture | Brand websites | Live demo | [Visit website](https://burrycouture.vercel.app/) |
| 14 | Akapsys Consultancy | Brand websites | Source only | [Source](https://github.com/salzyff/project2) |

Klasora is the lead case study on the page, followed by six featured builds (Klasora, Tallyra, Sellora, Blaykik Store, Ceeyline, Ceeydrip Jewelry) and an eight-project archive.

## Features

- Hero with a featured Ceeyline case study that opens the full case study dialog.
- Filterable, searchable work index (14 projects, five category filters, live result count, empty state).
- Lead case study for Klasora, featured project grid and a compact archive grid.
- Native `<dialog>` case studies with scroll lock, backdrop/Escape close, previous/next paging and focus restoration to the card that opened them.
- Accessible mobile navigation: `aria-expanded` / `aria-controls`, Escape and outside-click close, and body scroll lock.
- Capabilities band, about section with portrait and toolbox, contact section with WhatsApp/email, footer.
- SEO and sharing: canonical URL, Open Graph and Twitter cards, generated 1200×630 OG image, JSON-LD `Person` and `WebSite`, `sitemap.xml`, `robots.txt`, SVG favicon and PNG touch icons.

## Tech stack

- [React 19](https://react.dev/) + [Vite 8](https://vite.dev/) (no router, no UI kit, no icon dependency)
- Hand-written CSS with custom properties; component CSS is split into `src/styles/*.css`
- Node's built-in test runner for data and site integrity checks
- [`sharp`](https://sharp.pixelplumbing.com/) as a dev dependency for image optimisation

## Getting started

Requires Node.js 20+ (developed on Node 23).

```bash
npm install
npm run dev       # start the local dev server
npm run build     # production build to dist/
npm run preview   # preview the production build
npm test          # data + site integrity tests
npm run images    # regenerate responsive images from design-assets/
```

## Project structure

```text
.
├─ design-assets/            # original screenshots + portrait (not served)
├─ public/
│  ├─ fonts/                 # self-hosted woff2 subsets
│  ├─ images/
│  │  ├─ projects/           # generated AVIF/WebP/JPEG screenshots
│  │  └─ portrait-*.{avif,webp,jpg}
│  ├─ favicon.svg, favicon-32.png, apple-touch-icon.png
│  ├─ og-image.jpg, robots.txt, sitemap.xml
├─ scripts/
│  └─ optimize-images.mjs    # sharp pipeline: crops, resizes, encodes
├─ src/
│  ├─ components/            # Header, Hero, Work, cards, dialog, sections
│  ├─ data/projects.js       # single source of truth for project content
│  ├─ lib/                   # contact links and image srcset helpers
│  ├─ styles/                # base, header, hero, work, sections, dialog
│  ├─ hooks.js               # reveal, active section, scrolled header
│  ├─ App.jsx
│  ├─ main.jsx
│  └─ styles.css             # entry point that imports the styles above
├─ tests/
│  ├─ portfolio.test.mjs     # project data + generated image checks
│  └─ site.test.mjs          # index.html, metadata and asset checks
└─ index.html
```

## Editing project content

All copy for projects lives in [`src/data/projects.js`](./src/data/projects.js). Each entry has:

| Field | Notes |
| --- | --- |
| `id`, `number`, `title`, `type`, `category` | `number` must stay sequential and match `pad(index + 1)` |
| `featured` | Featured projects appear in the larger grid; the rest go to the archive |
| `status` | `{ tone, label }`; tones: `live`, `paused`, `dev`, `local`, `source` |
| `summary`, `problem`, `built[]`, `tags[]` | Shown on cards and in the case study dialog |
| `note` | Honest caveat shown under "Good to know" (may be empty) |
| `link`, `repository` | `null` or `{ url, label }` / `"owner/repo"`. Paused and in-development projects must not have a live link |
| `image`, `imageAlt` | Screenshot base name in `public/images/projects/` plus alt text |
| `cover` | Used instead of `image` when no real screenshot exists: `{ theme, eyebrow, wordmark, tagline, ledger }` |

Run `npm test` after editing: it verifies the data shape, category membership, link hygiene and that every referenced image variant exists.

### Images

Originals live in `design-assets/` (outside `public/` so they are never bundled). `npm run images` uses `scripts/optimize-images.mjs` to crop a 16px scrollbar strip, normalise screenshots to 1332×926, and emit:

- `public/images/projects/{id}-{640,960,1332,1600}.{avif,webp}`
- `public/images/projects/{id}-1600.jpg` (JPEG fallback)
- `public/images/portrait-{480,720,900}.{avif,webp}` and `portrait-900.jpg`

Add a new screenshot to `design-assets/screenshots/` named after the project id (for example `klasora.jpg`), run `npm run images`, then reference it in `src/data/projects.js`. Every image in that folder is processed automatically; the portrait is picked up from `design-assets/portrait/`.

### Fonts

Font subsets are stored in `public/fonts/` and declared with `@font-face` in `src/styles/base.css`. Space Grotesk (variable 400–700) and Instrument Serif italic are preloaded in `index.html`.

## Status notes (kept deliberately honest)

- **Klasora** — portal is live; sign-in details are issued by the school and the LAN edition runs offline, so there is no public demo account.
- **Tallyra** and **Sellora** — in active development (private monorepo). Authentication, onboarding, the shared multi-tenant schema and parts of the sales foundation exist; full interfaces are not finished. No public links are shown. Both share a VAYRON multi-tenant Supabase/PostgreSQL foundation with role-based access, row-level security and subscription entitlements.
- **Blaykik Store** — storefront is live; product and payment setup is still in progress.
- **Ceeyline** and **Ceeydrip Jewelry** — builds are complete, but their Vercel deployments are paused. They are labelled "Deployment paused" with no live link. Ceeydrip's source is public on GitHub; Ceeyline's repository is private.
- **Jewellery Atelier** — a private 3D ring configurator experiment with no public deployment.
- **Akapsys Consultancy** — the old preview is offline; source is available on GitHub.

## Testing

```bash
npm test
```

The tests use only `node:test` and `node:assert`:

- `tests/portfolio.test.mjs` — unique sequential ids/numbers, required fields, valid categories/statuses, link/repository and honesty rules, cover data for projects without screenshots, and existence/completeness of generated responsive image files.
- `tests/site.test.mjs` — document title/description encoding, canonical and social metadata, local asset references in `index.html`, JSON-LD presence, sitemap/robots files and banned dead-link checks.

## Deployment

The site is a static Vite build. Hosting is on Vercel with the build command `npm run build` and output directory `dist`. Any static host works — `dist/` is self-contained (images and fonts are served from `public/`).

The production domain is `https://www.salamakapo.com.ng/`. If the domain changes, update:

- `index.html` — canonical, Open Graph/Twitter URLs, JSON-LD `@id`/URLs
- `public/robots.txt` — sitemap URL
- `public/sitemap.xml` — `<loc>`
- `src/lib/contact.js` — contact links are independent of the domain

## Contact

- Email: [salzyff@gmail.com](mailto:salzyff@gmail.com)
- GitHub: [github.com/salzyff](https://github.com/salzyff)
- WhatsApp: [wa.me/2347042785091](https://wa.me/2347042785091)
