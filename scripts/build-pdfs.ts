/**
 * Generates CV, Resume and Proposal (TH + EN) as PDFs in public/downloads/ by printing HTML in a headless browser.
 * Alternative to scripts/build-docs.sh for machines without LibreOffice (e.g. Windows); content, selection and
 * file names are shared with the .docx generator through scripts/document-content.ts.
 *
 * Browser: the installed Microsoft Edge on Windows, Playwright's Chromium elsewhere.
 * Override with PDF_BROWSER_CHANNEL (e.g. "msedge", "chrome", or "chromium" for the bundled build).
 *
 * Usage: npm run docs:pdf
 */
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "@playwright/test";
import { LOCALES, type Locale } from "../src/content/types";
import { formatPeriod } from "../src/lib/locale";
import { documentFileName, education, experience, profile, skillGroups, type DocumentKind } from "../src/content/profile";
import { flagshipProjects } from "../src/content/projects";
import { portfolioStats } from "../src/content/stats";
import { deliveryProcess, principles, referenceLayers } from "../src/content/approach";
import { proposal } from "../src/content/proposal";
import {
  CV_HIGHLIGHTS_PER_PROJECT,
  DOC_META,
  L,
  LABELS,
  PROPOSAL_HIGHLIGHTS_PER_PROJECT,
  RESUME_SKILLS_PER_GROUP,
  contactParts,
  cvProjects,
  documentDate,
  otherProjectsByDomain,
  principleTitles,
  projectMeta,
  resumeProjects,
} from "./document-content";

const OUT_DIR = join(process.cwd(), "public", "downloads");
const BROWSER_CHANNEL = process.env.PDF_BROWSER_CHANNEL ?? (process.platform === "win32" ? "msedge" : undefined);

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const list = (items: string[], tag: "ul" | "ol" = "ul") => `<${tag}>${items.map((i) => `<li>${i}</li>`).join("")}</${tag}>`;
const strongLead = (lead: string, text: string) => `<strong>${esc(lead)}:</strong> ${esc(text)}`;

const CSS = `
@page { size: A4; }
* { box-sizing: border-box; }
body {
  font-family: "Noto Sans Thai", "Noto Sans", "Segoe UI", "Leelawadee UI", Tahoma, sans-serif;
  color: #0F172A;
  font-size: 9.5pt;
  line-height: 1.48;
  margin: 0;
}
h1.title { font-size: 20pt; margin: 0 0 2px 0; color: #0F172A; border: 0; }
.headline { font-size: 11.5pt; font-weight: 700; color: #0F766E; margin: 0 0 6px 0; }
.contact { font-size: 8.5pt; color: #475569; margin: 0 0 12px 0; line-height: 1.45; }
h1 { font-size: 12pt; color: #0F766E; border-bottom: 1.5px solid #0F766E; padding-bottom: 2px; margin: 14px 0 6px 0; break-after: avoid; }
h2 { font-size: 10.2pt; color: #0F172A; margin: 10px 0 3px 0; break-after: avoid; }
p { margin: 0 0 6px 0; }
.meta { font-size: 8.5pt; color: #475569; margin: 0 0 4px 0; break-after: avoid; }
.note { font-size: 8pt; color: #475569; font-style: italic; margin: 0 0 6px 0; }
ul, ol { margin: 2px 0 6px 0; padding-left: 18px; }
li { margin-bottom: 2.5px; }
table { width: 100%; border-collapse: collapse; margin: 6px 0 8px 0; font-size: 8.5pt; }
th, td { border: 1px solid #CBD5E1; padding: 4px 7px; text-align: left; vertical-align: top; }
th { background: #E6F4F1; font-weight: 700; }
.page-break { break-after: page; }
.cover { padding-top: 70mm; }
body.resume { font-size: 8.6pt; line-height: 1.34; }
body.resume h1.title { font-size: 18pt; }
body.resume .headline { font-size: 10.5pt; margin-bottom: 4px; }
body.resume .contact { font-size: 8pt; margin-bottom: 8px; }
body.resume h1 { font-size: 10.8pt; margin: 8px 0 4px 0; }
body.resume p, body.resume li { margin-bottom: 2px; }
`;

function wrapHtml(kind: DocumentKind, locale: Locale, body: string, bodyClass = ""): string {
  const { title, subject } = DOC_META[kind];
  return `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8">
<title>${esc(`${profile.name.en} — ${title}`)}</title>
<meta name="author" content="${esc(profile.name.en)}">
<meta name="description" content="${esc(L(subject, locale))}">
<style>${CSS}</style>
</head>
<body class="${bodyClass}">${body}</body>
</html>`;
}

const contactHtml = (locale: Locale) =>
  `<p class="contact">${contactParts(locale).map((c) => strongLead(c.label, c.value)).join(" &nbsp;·&nbsp; ")}</p>`;

const nameBlockHtml = (locale: Locale) => `<h1 class="title">${esc(L(profile.name, locale))}</h1>
<p class="headline">${esc(L(profile.headline, locale))}</p>
${contactHtml(locale)}`;

const skillsHtml = (locale: Locale, perGroup?: number) =>
  skillGroups.map((g) => `<p>${strongLead(L(g.name, locale), g.items.slice(0, perGroup).join(", "))}</p>`).join("");

const educationHtml = (locale: Locale) =>
  education.length ? `<h1>${esc(L(LABELS.education, locale))}</h1>${list(education.map((e) => esc(L(e, locale))))}` : "";

function buildCvHtml(locale: Locale): string {
  const others = otherProjectsByDomain(locale);
  const parts: string[] = [
    nameBlockHtml(locale),
    `<h1>${esc(L(LABELS.summary, locale))}</h1>`,
    ...profile.about.map((p) => `<p>${esc(L(p, locale))}</p>`),
    `<h2>${esc(L(LABELS.byNumbers, locale))}</h2>`,
    list(portfolioStats.map((s) => `<strong>${esc(s.value)}</strong> ${esc(L(s.label, locale))}`)),
    `<h1>${esc(L(LABELS.experience, locale))}</h1>`,
    ...experience.map(
      (e) => `<h2>${esc(L(e.role, locale))} · ${esc(L(e.company, locale))}</h2>
<p class="meta">${esc(formatPeriod(e.period, locale))}</p>
${list(e.points.map((x) => esc(L(x, locale))))}`,
    ),
    `<h1>${esc(L(LABELS.skills, locale))}</h1>`,
    skillsHtml(locale),
    `<h1>${esc(L(LABELS.leadership, locale))}</h1>`,
    `<p>${esc(principleTitles(principles.map((p) => L(p.title, locale))))}</p>`,
    `<h1>${esc(L(LABELS.selected, locale))}</h1>`,
    `<p class="note">${esc(L(LABELS.confidential, locale))}</p>`,
    ...cvProjects().map(
      (p) => `<h2>${esc(L(p.title, locale))}</h2>
<p class="meta">${esc(projectMeta(p, locale))}</p>
<p>${esc(L(p.summary, locale))}</p>
<p class="meta">${strongLead(L(LABELS.highlights, locale), p.highlights.slice(0, CV_HIGHLIGHTS_PER_PROJECT).map((h) => L(h, locale)).join(" · "))}</p>
<p class="meta">${strongLead(L(LABELS.stack, locale), p.stack.join(", "))}</p>`,
    ),
  ];
  if (others.length) {
    parts.push(`<h1>${esc(L(LABELS.otherProjects, locale))}</h1>`, list(others.map((o) => strongLead(o.domain, o.titles))));
  }
  parts.push(educationHtml(locale));
  return wrapHtml("cv", locale, parts.join("\n"));
}

function buildResumeHtml(locale: Locale): string {
  const parts: string[] = [
    nameBlockHtml(locale),
    `<h1>${esc(L(LABELS.summary, locale))}</h1>`,
    `<p>${esc(L(profile.summary, locale))}</p>`,
    `<h1>${esc(L(LABELS.experience, locale))}</h1>`,
    // One line per role keeps six roles on one page; achievements are in the CV and the selected projects below.
    list(
      experience.map(
        (e) =>
          `<strong>${esc(L(e.role, locale))} · ${esc(L(e.company, locale))}</strong> <span class="meta">(${esc(formatPeriod(e.period, locale))})</span>`,
      ),
    ),
    `<h1>${esc(L(LABELS.skills, locale))}</h1>`,
    skillsHtml(locale, RESUME_SKILLS_PER_GROUP),
    `<h1>${esc(L(LABELS.selected, locale))}</h1>`,
    list(resumeProjects().map((p) => `<strong>${esc(L(p.title, locale))}</strong> — ${esc(L(p.summary, locale))}`)),
    educationHtml(locale),
  ];
  return wrapHtml("resume", locale, parts.join("\n"), "resume");
}

function buildProposalHtml(locale: Locale): string {
  const table = (headers: string[], rows: string[][]) =>
    `<table><thead><tr>${headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows
      .map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`)
      .join("")}</tbody></table>`;
  const parts: string[] = [
    `<div class="cover">
<h1 class="title">${esc(L(proposal.title, locale))}</h1>
<p class="headline" style="margin-bottom: 24px">${esc(L(proposal.subtitle, locale))}</p>
<p class="meta">${strongLead(L(LABELS.preparedFor, locale), L(LABELS.audience, locale))}</p>
<p class="meta">${strongLead(L(LABELS.preparedBy, locale), `${L(profile.name, locale)} — ${L(profile.headline, locale)}`)}</p>
<p class="meta">${strongLead(L(LABELS.date, locale), documentDate(locale))}</p>
</div>
<div class="page-break"></div>`,
    `<h1>1. ${esc(L(LABELS.execSummary, locale))}</h1>`,
    ...proposal.executiveSummary.map((p) => `<p>${esc(L(p, locale))}</p>`),
    `<h2>${esc(L(LABELS.byNumbers, locale))}</h2>`,
    list(portfolioStats.map((s) => `<strong>${esc(s.value)}</strong> ${esc(L(s.label, locale))}`)),
    `<h1>2. ${esc(L(LABELS.problems, locale))}</h1>`,
    list(proposal.problemsWeSolve.map((x) => strongLead(L(x.title, locale), L(x.body, locale)))),
    `<h1>3. ${esc(L(LABELS.services, locale))}</h1>`,
    ...proposal.services.map((s) => `<h2>${esc(L(s.title, locale))}</h2><p>${esc(L(s.body, locale))}</p>`),
    `<h1>4. ${esc(L(LABELS.architecture, locale))}</h1>`,
    table(
      [L(LABELS.layer, locale), L(LABELS.responsibility, locale), L(LABELS.technology, locale)],
      referenceLayers.map((l) => [L(l.name, locale), L(l.description, locale), l.tech.join(", ")]),
    ),
    `<h2>${esc(L(LABELS.principles, locale))}</h2>`,
    list(principles.map((p) => strongLead(L(p.title, locale), L(p.body, locale)))),
    `<h1>5. ${esc(L(LABELS.delivery, locale))}</h1>`,
    list(deliveryProcess.map((s) => strongLead(L(s.title, locale), L(s.body, locale))), "ol"),
    `<h2>${esc(L(LABELS.quality, locale))}</h2>`,
    list(proposal.qualityGates.map((q) => esc(L(q, locale)))),
    `<h1>6. ${esc(L(LABELS.caseStudies, locale))}</h1>`,
    `<p class="note">${esc(L(LABELS.confidential, locale))}</p>`,
    ...flagshipProjects.map(
      (p) => `<h2>${esc(L(p.title, locale))}</h2>
<p class="meta">${esc(projectMeta(p, locale))}</p>
<p>${esc(L(p.summary, locale))}</p>
${list(p.highlights.slice(0, PROPOSAL_HIGHLIGHTS_PER_PROJECT).map((h) => esc(L(h, locale))))}`,
    ),
    `<h1>7. ${esc(L(LABELS.engagement, locale))}</h1>`,
    table(
      [L(LABELS.model, locale), L(LABELS.bestFor, locale), L(LABELS.includes, locale), L(LABELS.commercial, locale)],
      proposal.engagementModels.map((m) => [L(m.name, locale), L(m.bestFor, locale), L(m.includes, locale), L(m.commercial, locale)]),
    ),
    `<h2>${esc(L(LABELS.phases, locale))}</h2>`,
    table([L(LABELS.phase, locale), L(LABELS.outcome, locale)], proposal.deliveryPhases.map((ph) => [L(ph.name, locale), L(ph.outcome, locale)])),
    `<h2>${esc(L(LABELS.assumptions, locale))}</h2>`,
    list(proposal.assumptions.map((a) => esc(L(a, locale)))),
    `<h2>${esc(L(LABELS.exclusions, locale))}</h2>`,
    list(proposal.exclusions.map((x) => esc(L(x, locale)))),
    `<h1>8. ${esc(L(LABELS.governance, locale))}</h1>`,
    list(proposal.governance.map((g) => esc(L(g, locale)))),
    `<h1>9. ${esc(L(LABELS.nextSteps, locale))}</h1>`,
    list(proposal.nextSteps.map((s) => esc(L(s, locale))), "ol"),
    `<h2>${esc(L(LABELS.contact, locale))}</h2>`,
    contactHtml(locale),
  ];
  return wrapHtml("proposal", locale, parts.join("\n"));
}

const footer = (kind: DocumentKind, locale: Locale) =>
  `<div style="width:100%;font-size:7pt;color:#475569;text-align:right;padding:0 18mm;font-family:sans-serif">${esc(
    `${L(profile.name, locale)} · ${DOC_META[kind].title} · ${L(LABELS.page, locale)} `,
  )}<span class="pageNumber"></span></div>`;

async function main() {
  mkdirSync(OUT_DIR, { recursive: true });
  const browser = await chromium.launch({ channel: BROWSER_CHANNEL === "chromium" ? undefined : BROWSER_CHANNEL });
  try {
    const page = await browser.newPage();
    const builders: Record<DocumentKind, (locale: Locale) => string> = { cv: buildCvHtml, resume: buildResumeHtml, proposal: buildProposalHtml };
    for (const [kind, build] of Object.entries(builders) as [DocumentKind, (locale: Locale) => string][]) {
      for (const locale of LOCALES) {
        const path = join(OUT_DIR, documentFileName(kind, locale));
        await page.setContent(build(locale), { waitUntil: "load" });
        await page.pdf({
          path,
          format: "A4",
          printBackground: true,
          displayHeaderFooter: true,
          headerTemplate: "<span></span>",
          footerTemplate: footer(kind, locale),
          margin: { top: "16mm", bottom: "18mm", left: "18mm", right: "18mm" },
        });
        console.log(`wrote ${path}`);
      }
    }
  } finally {
    await browser.close();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
