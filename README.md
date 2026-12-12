# Portfolio — Software Engineer & Software Architect

Bilingual (TH / EN) static portfolio site, plus a CV, Resume and Proposal generated from the same typed content.

- **Site:** Next.js 16 (App Router, `output: "export"`), React 19, Tailwind CSS 4. No backend; deployable to any static host.
- **Documents:** `docx` → `.docx` (`docs/`) → LibreOffice → PDF (`public/downloads/`, linked from the site).
- **Single source of truth:** everything public lives in `src/content/`. The pages and the document builder only render it.
- **Standards:** WCAG 2.2 AA (axe-checked on every page, light and dark), canonical + `hreflang` (incl. `x-default`),
  Open Graph / Twitter cards, JSON-LD (`WebSite`, `Person`, `CreativeWork`), `sitemap.xml`, `robots.txt`, bilingual 404.

## Structure

```
src/
  app/[locale]/           routes: home, projects, projects/[slug], architecture, about, contact
  components/             small presentational components (+ 3 client components: nav, locale switch, filter)
  content/                typed bilingual content — edit here
    profile.ts            name, summary, skills, experience, education, contact channels, document file names
    projects.case-studies.ts   tier-1 anonymized case studies
    case-study-details.ts      key decisions + concept architecture diagram per case study
    projects.catalogue.ts      tier-2 project cards
    proposal.ts           proposal / capability statement (pricing basis, phases, assumptions, exclusions)
    approach.ts, domains.ts, stats.ts, i18n.ts
  lib/                    locale + date formatting, site URL / base path, SEO metadata + JSON-LD
scripts/
  document-content.ts     what goes into the CV / Resume / Proposal (labels, selection), shared by both generators
  build-docs.ts / .sh     CV, Resume, Proposal (TH + EN) as .docx → PDF via LibreOffice
  build-pdfs.ts           same documents as PDF via a headless browser
  build-og.ts             Open Graph images (public/og/)
  serve-static.mjs        serves out/ like a static host (used by e2e)
  check-content.mjs       confidentiality + completeness gate
  denylist.txt            terms that must never be published (client/org names, internal repos)
tests/
  unit/                   Vitest: helpers, SEO, content invariants (both locales, no placeholders, valid periods…)
  e2e/                    Playwright: every sitemap page × desktop/mobile — semantics, console errors, overflow, axe
.github/workflows/
  ci.yml                  lint, typecheck, unit, build, content gate, e2e + accessibility
  pages.yml               build with the Pages base path and deploy to GitHub Pages
docs/
  portfolio-analysis.md   engineering & development-management summary of all analysed repositories
  *.docx                  generated documents
```

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local dev server (`/` redirects to `/th/` or `/en/`) |
| `npm run verify` | lint + typecheck + unit tests + static build + content check |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | E2E + WCAG 2.2 AA audit against `out/` (run `npm run build` first; `npx playwright install chromium` once) |
| `npm run serve` | Serve `out/` locally at http://localhost:4173 |
| `npm run docs` | Regenerate `.docx` and PDFs (needs `soffice` and Noto Sans / Noto Sans Thai fonts) |
| `npm run docs:pdf` | PDFs only, printed by a headless browser — no LibreOffice needed (uses Microsoft Edge on Windows) |
| `npm run og` | Regenerate Open Graph images (after changing the headline or stats) |
| `npm run check:content` | Fails on any denylisted term in content, docs or `out/`; warns on TODO placeholders |
| `npm run check:release` | Same, but also fails while TODO placeholders remain — run before publishing |

After `npm run docs`, run `npm run build` again so the new PDFs are copied into `out/`.

## Configuration

| Variable | Purpose | Default |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public origin for canonical URLs, Open Graph, `sitemap.xml`, `robots.txt` | `https://example.com` |
| `NEXT_PUBLIC_BASE_PATH` | Sub-path when served from one, e.g. `/Portfolio` on a GitHub Pages project site | `""` |

Requires Node.js 22.12+ (see `.nvmrc`).

## Deploy

**GitHub Pages:** enable *Settings → Pages → Source: GitHub Actions*. Every push to `main` runs `pages.yml`, which
builds with the correct base path and origin, runs the release gate and deploys `out/`.

**Cloudflare Workers:** `wrangler.jsonc` deploys `out/` as static assets and runs `npm run build` first, so the
Workers Builds deploy command can stay `npx wrangler deploy`. Set `NEXT_PUBLIC_SITE_URL` in the build variables.

**Other static hosts** (Vercel, Nginx…): set the variables above, run `npm run build` and publish `out/`.

Serve the site from one canonical URL: if both GitHub Pages and Cloudflare are live, point `NEXT_PUBLIC_SITE_URL` on
both builds at the one you want indexed.

## Before publishing

1. Review the items in section 6 of `docs/portfolio-analysis.md` (LinkedIn, education, roles, employer naming).
2. Check the content against your NDA / employment terms. Case studies are anonymized, but you are responsible for what you publish.
3. Run `npm run docs && npm run verify && npm run test:e2e && npm run check:release`.

## Confidentiality rules

- No client or organisation names, internal repository names, hostnames, people, source code, schemas, business figures or screenshots.
- Products owned by the author (SENIC) and public repositories may be shown and linked.
- Add any new sensitive term to `scripts/denylist.txt`; the content check enforces it on every build.
