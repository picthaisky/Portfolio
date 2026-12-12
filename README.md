# Portfolio — Software Engineer & Software Architect

Bilingual (TH / EN) static portfolio site, plus a CV, Resume and Proposal generated from the same typed content.

- **Site:** Next.js 16 (App Router, `output: "export"`), React 19, Tailwind CSS 4. No backend; deployable to any static host.
- **Documents:** `docx` → `.docx` (`docs/`) → LibreOffice → PDF (`public/downloads/`, linked from the site).
- **Single source of truth:** everything public lives in `src/content/`. The pages and the document builder only render it.

## Structure

```
src/
  app/[locale]/           routes: home, projects, projects/[slug], architecture, about, contact
  components/             small presentational components (+ 3 client components: nav, locale switch, filter)
  content/                typed bilingual content — edit here
    profile.ts            name, summary, skills, experience, education, contact (has TODO placeholders)
    projects.case-studies.ts   tier-1 anonymized case studies
    projects.catalogue.ts      tier-2 project cards
    proposal.ts           proposal / capability statement (commercial terms are TODO)
    approach.ts, domains.ts, stats.ts, i18n.ts
  lib/                    locale helpers, site URL
scripts/
  build-docs.ts / .sh     CV, Resume, Proposal (TH + EN)
  check-content.mjs       confidentiality + completeness gate
  denylist.txt            terms that must never be published (client/org names, internal repos)
docs/
  portfolio-analysis.md   engineering & development-management summary of all analysed repositories
  *.docx                  generated documents
```

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local dev server (`/` redirects to `/th/` or `/en/`) |
| `npm run verify` | lint + typecheck + static build + content check |
| `npm run docs` | Regenerate `.docx` and PDFs (needs `soffice` and Noto Sans / Noto Sans Thai fonts) |
| `npm run check:content` | Fails on any denylisted term in content, docs or `out/`; warns on TODO placeholders |
| `npm run check:release` | Same, but also fails while TODO placeholders remain — run before publishing |

After `npm run docs`, run `npm run build` again so the new PDFs are copied into `out/`.

## Configuration

| Variable | Purpose | Default |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, `sitemap.xml`, `robots.txt` | `https://example.com` |

## Before publishing

1. Fill every TODO placeholder in `src/content/profile.ts` and `src/content/proposal.ts`.
2. Confirm roles and team sizes in `src/content/projects.case-studies.ts`.
3. Check the content against your NDA / employment terms. Case studies are anonymized, but you are responsible for what you publish.
4. Set `NEXT_PUBLIC_SITE_URL`, then run `npm run docs && npm run verify && npm run check:release`.
5. Deploy `out/` (Vercel, GitHub Pages, Cloudflare Pages, Nginx…).

## Confidentiality rules

- No client or organisation names, internal repository names, hostnames, people, source code, schemas, business figures or screenshots.
- Products owned by the author (SENIC) and public repositories may be shown and linked.
- Add any new sensitive term to `scripts/denylist.txt`; the content check enforces it on every build.
