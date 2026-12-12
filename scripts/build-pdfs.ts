/**
 * Generates CV, Resume and Proposal (TH + EN) as PDFs in public/downloads/ using headless Microsoft Edge
 * from the same content modules as scripts/build-docs.ts (Windows-friendly alternative to LibreOffice).
 *
 * Usage: npx tsx scripts/build-pdfs.ts
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { LOCALES, type Locale, type Localized, type Project } from "../src/content/types";
import { formatPeriod } from "../src/lib/locale";
import { contactChannels, education, experience, profile, skillGroups } from "../src/content/profile";
import { flagshipProjects, listedProjects, projects } from "../src/content/projects";
import { portfolioStats } from "../src/content/stats";
import { deliveryProcess, principles, referenceLayers } from "../src/content/approach";
import { proposal } from "../src/content/proposal";
import { domains } from "../src/content/domains";

const EDGE_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const OUT_DIR = join(process.cwd(), "public", "downloads");

const L = (text: Localized, locale: Locale) => text[locale];
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const LABELS = {
  summary: { en: "Professional Summary", th: "สรุปโปรไฟล์" },
  competencies: { en: "Core Competencies", th: "ความเชี่ยวชาญหลัก" },
  skills: { en: "Technical Skills", th: "ทักษะทางเทคนิค" },
  selected: { en: "Selected Projects", th: "ผลงานที่คัดสรร" },
  otherProjects: { en: "Additional Systems Delivered", th: "ระบบอื่น ๆ ที่ส่งมอบ" },
  leadership: { en: "Architecture & Engineering Management", th: "การออกแบบสถาปัตยกรรมและบริหารการพัฒนา" },
  experience: { en: "Experience", th: "ประสบการณ์ทำงาน" },
  education: { en: "Education & Certifications", th: "การศึกษาและใบรับรอง" },
  stack: { en: "Stack", th: "เทคโนโลยี" },
  confidential: {
    en: "Client names and source code are withheld under confidentiality; projects are described at architecture level.",
    th: "ไม่เปิดเผยชื่อลูกค้าและซอร์สโค้ดตามข้อตกลงการรักษาความลับ ผลงานอธิบายในระดับสถาปัตยกรรม",
  },
  preparedBy: { en: "Prepared by", th: "จัดทำโดย" },
  preparedFor: { en: "Prepared for", th: "เสนอต่อ" },
  date: { en: "Date", th: "วันที่" },
  clientTodo: { en: "The company and all clients", th: "บริษัทและลูกค้าทุกท่าน" },
  execSummary: { en: "Executive Summary", th: "บทสรุปผู้บริหาร" },
  problems: { en: "Challenges We Solve", th: "โจทย์ที่เราช่วยแก้" },
  services: { en: "Services", th: "บริการ" },
  architecture: { en: "Architecture Approach", th: "แนวทางสถาปัตยกรรม" },
  principles: { en: "Design principles", th: "หลักการออกแบบ" },
  delivery: { en: "Delivery Methodology", th: "วิธีการส่งมอบงาน" },
  quality: { en: "Quality gates", th: "Quality gates" },
  caseStudies: { en: "Relevant Experience", th: "ผลงานที่เกี่ยวข้อง" },
  engagement: { en: "Engagement Models", th: "รูปแบบการว่าจ้าง" },
  model: { en: "Model", th: "รูปแบบ" },
  bestFor: { en: "Best for", th: "เหมาะกับ" },
  includes: { en: "Includes", th: "ครอบคลุม" },
  commercial: { en: "Commercials", th: "เงื่อนไขเชิงพาณิชย์" },
  governance: { en: "Project Governance & Communication", th: "การกำกับโครงการและการสื่อสาร" },
  nextSteps: { en: "Next Steps", th: "ขั้นตอนถัดไป" },
  contact: { en: "Contact", th: "ติดต่อ" },
  layer: { en: "Layer", th: "ชั้น" },
  responsibility: { en: "Responsibility", th: "หน้าที่" },
  technology: { en: "Technology", th: "เทคโนโลยี" },
  byNumbers: { en: "By the numbers", th: "ตัวเลขสำคัญ" },
} satisfies Record<string, Localized>;

const CSS = `
@page { size: A4; margin: 16mm 18mm; }
* { box-sizing: border-box; }
body {
  font-family: "Noto Sans Thai", "Noto Sans", "Segoe UI", "Leelawadee UI", Tahoma, sans-serif;
  color: #0F172A;
  font-size: 9.5pt;
  line-height: 1.48;
  margin: 0;
}
h1.title { font-size: 20pt; margin: 0 0 2px 0; color: #0F172A; }
.headline { font-size: 11.5pt; font-weight: 700; color: #0F766E; margin: 0 0 6px 0; }
.contact { font-size: 8.5pt; color: #475569; margin: 0 0 12px 0; line-height: 1.45; }
h1 {
  font-size: 12pt;
  color: #0F766E;
  border-bottom: 1.5px solid #0F766E;
  padding-bottom: 2px;
  margin: 14px 0 6px 0;
  page-break-after: avoid;
}
h2 { font-size: 10.2pt; color: #0F172A; margin: 10px 0 3px 0; page-break-after: avoid; }
p { margin: 0 0 6px 0; }
.meta { font-size: 8.5pt; color: #475569; margin: 0 0 4px 0; }
.note { font-size: 8pt; color: #475569; font-style: italic; margin: 0 0 6px 0; }
ul, ol { margin: 2px 0 6px 0; padding-left: 18px; }
li { margin-bottom: 2.5px; }
table { width: 100%; border-collapse: collapse; margin: 6px 0 8px 0; font-size: 8.5pt; }
th, td { border: 1px solid #CBD5E1; padding: 4px 7px; text-align: left; vertical-align: top; }
th { background: #E6F4F1; font-weight: 700; }
.page-break { page-break-after: always; }
.cover { padding-top: 70mm; }
body.resume { font-size: 8.6pt; line-height: 1.34; }
body.resume h1.title { font-size: 18pt; }
body.resume .headline { font-size: 10.5pt; margin-bottom: 4px; }
body.resume .contact { font-size: 8pt; margin-bottom: 8px; }
body.resume h1 { font-size: 10.8pt; margin: 8px 0 4px 0; }
body.resume p, body.resume li { margin-bottom: 2px; }
`;

function wrapHtml(locale: Locale, title: string, body: string, bodyClass = ""): string {
  return `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
<style>${CSS}</style>
</head>
<body class="${bodyClass}">${body}</body>
</html>`;
}

function contactHtml(locale: Locale): string {
  return `<p class="contact">${contactChannels
    .map((c) => {
      const val = typeof c.value === "string" ? c.value : L(c.value, locale);
      return `<strong>${esc(L(c.label, locale))}:</strong> ${esc(val)}`;
    })
    .join(" &nbsp;·&nbsp; ")}</p>`;
}

function nameBlockHtml(locale: Locale): string {
  return `<h1 class="title">${esc(L(profile.name, locale))}</h1>
<p class="headline">${esc(L(profile.headline, locale))}</p>
${contactHtml(locale)}`;
}

const projectMeta = (p: Project, locale: Locale) =>
  `${L(p.context, locale)} · ${formatPeriod(p.period, locale)} · ${L(p.role, locale)}`;

function buildCvHtml(locale: Locale): string {
  const detailed = flagshipProjects.slice(0, 10);
  const detailedSlugs = new Set(detailed.map((p) => p.slug));
  const others = listedProjects.filter((p) => !detailedSlugs.has(p.slug));

  const parts: string[] = [
    nameBlockHtml(locale),
    `<h1>${esc(L(LABELS.summary, locale))}</h1>`,
    ...profile.about.map((p) => `<p>${esc(L(p, locale))}</p>`),
    `<h2>${esc(L(LABELS.byNumbers, locale))}</h2>`,
    `<ul>${portfolioStats.map((s) => `<li><strong>${esc(s.value)}</strong> ${esc(L(s.label, locale))}</li>`).join("")}</ul>`,
    `<h1>${esc(L(LABELS.experience, locale))}</h1>`,
    ...experience.map(
      (e) =>
        `<h2>${esc(L(e.role, locale))} · ${esc(L(e.company, locale))}</h2>
<p class="meta">${esc(e.period)}</p>
<ul>${e.points.map((x) => `<li>${esc(L(x, locale))}</li>`).join("")}</ul>`,
    ),
    `<h1>${esc(L(LABELS.competencies, locale))}</h1>`,
    `<ul>${domains
      .filter((d) => projects.some((p) => p.domain === d.id))
      .map((d) => `<li><strong>${esc(L(d.name, locale))}:</strong> ${esc(L(d.description, locale))}</li>`)
      .join("")}</ul>`,
    `<h1>${esc(L(LABELS.skills, locale))}</h1>`,
    `<table><thead><tr><th style="width:24%">${esc(L(LABELS.layer, locale))}</th><th>${esc(L(LABELS.technology, locale))}</th></tr></thead><tbody>${skillGroups
      .map((g) => `<tr><td>${esc(L(g.name, locale))}</td><td>${esc(g.items.join(", "))}</td></tr>`)
      .join("")}</tbody></table>`,
    `<h1>${esc(L(LABELS.leadership, locale))}</h1>`,
    `<ul>${principles.map((p) => `<li><strong>${esc(L(p.title, locale))}:</strong> ${esc(L(p.body, locale))}</li>`).join("")}</ul>`,
    `<h1>${esc(L(LABELS.selected, locale))}</h1>`,
    `<p class="note">${esc(L(LABELS.confidential, locale))}</p>`,
    ...detailed.map(
      (p) => `<h2>${esc(L(p.title, locale))}</h2>
<p class="meta">${esc(projectMeta(p, locale))}</p>
<p>${esc(L(p.summary, locale))}</p>
<ul>${p.highlights.slice(0, 2).map((h) => `<li>${esc(L(h, locale))}</li>`).join("")}</ul>
<p class="meta"><strong>${esc(L(LABELS.stack, locale))}:</strong> ${esc(p.stack.join(", "))}</p>`,
    ),
  ];

  if (others.length) {
    parts.push(`<h1>${esc(L(LABELS.otherProjects, locale))}</h1>`);
    parts.push(
      `<ul>${domains
        .map((d) => {
          const inDomain = others.filter((p) => p.domain === d.id);
          if (!inDomain.length) return "";
          return `<li><strong>${esc(L(d.name, locale))}:</strong> ${esc(inDomain.map((p) => L(p.title, locale)).join(" · "))}</li>`;
        })
        .join("")}</ul>`,
    );
  }

  parts.push(
    `<h1>${esc(L(LABELS.education, locale))}</h1>`,
    `<ul>${education.map((e) => `<li>${esc(L(e, locale))}</li>`).join("")}</ul>`,
  );

  return wrapHtml(locale, "Curriculum Vitae", parts.join("\n"));
}

function buildResumeHtml(locale: Locale): string {
  const top = flagshipProjects.slice(0, 4);
  const parts: string[] = [
    nameBlockHtml(locale),
    `<h1>${esc(L(LABELS.summary, locale))}</h1>`,
    `<p>${esc(L(profile.summary, locale))}</p>`,
    `<h1>${esc(L(LABELS.skills, locale))}</h1>`,
    ...skillGroups.map((g) => `<p><strong>${esc(L(g.name, locale))}:</strong> ${esc(g.items.join(", "))}</p>`),
    `<h1>${esc(L(LABELS.selected, locale))}</h1>`,
    `<ul>${top
      .map(
        (p) =>
          `<li><strong>${esc(L(p.title, locale))}</strong> — ${esc(L(p.summary, locale))} <span class="meta">[${esc(p.stack.slice(0, 3).join(", "))}]</span></li>`,
      )
      .join("")}</ul>`,
    `<h1>${esc(L(LABELS.experience, locale))}</h1>`,
    `<ul>${experience
      .map(
        (e) =>
          `<li><strong>${esc(L(e.role, locale))} · ${esc(L(e.company, locale))}</strong> <span class="meta">(${esc(e.period)})</span></li>`,
      )
      .join("")}</ul>`,
    `<h1>${esc(L(LABELS.education, locale))}</h1>`,
    `<p>${education.map((e) => esc(L(e, locale))).join(" · ")}</p>`,
  ];
  return wrapHtml(locale, "Resume", parts.join("\n"), "resume");
}

function buildProposalHtml(locale: Locale): string {
  const today = new Date().toISOString().slice(0, 10);
  const parts: string[] = [
    `<div class="cover">
<h1 class="title">${esc(L(proposal.title, locale))}</h1>
<p class="headline" style="margin-bottom: 24px">${esc(L(proposal.subtitle, locale))}</p>
<p class="meta"><strong>${esc(L(LABELS.preparedFor, locale))}:</strong> ${esc(L(LABELS.clientTodo, locale))}</p>
<p class="meta"><strong>${esc(L(LABELS.preparedBy, locale))}:</strong> ${esc(L(profile.name, locale))} — ${esc(L(profile.headline, locale))}</p>
<p class="meta"><strong>${esc(L(LABELS.date, locale))}:</strong> ${esc(today)}</p>
</div>
<div class="page-break"></div>`,
    `<h1>1. ${esc(L(LABELS.execSummary, locale))}</h1>`,
    ...proposal.executiveSummary.map((p) => `<p>${esc(L(p, locale))}</p>`),
    `<h2>${esc(L(LABELS.byNumbers, locale))}</h2>`,
    `<ul>${portfolioStats.map((s) => `<li><strong>${esc(s.value)}</strong> ${esc(L(s.label, locale))}</li>`).join("")}</ul>`,
    `<h1>2. ${esc(L(LABELS.problems, locale))}</h1>`,
    `<ul>${proposal.problemsWeSolve.map((x) => `<li><strong>${esc(L(x.title, locale))}:</strong> ${esc(L(x.body, locale))}</li>`).join("")}</ul>`,
    `<h1>3. ${esc(L(LABELS.services, locale))}</h1>`,
    ...proposal.services.map((s) => `<h2>${esc(L(s.title, locale))}</h2><p>${esc(L(s.body, locale))}</p>`),
    `<h1>4. ${esc(L(LABELS.architecture, locale))}</h1>`,
    `<table><thead><tr><th style="width:20%">${esc(L(LABELS.layer, locale))}</th><th style="width:42%">${esc(L(LABELS.responsibility, locale))}</th><th>${esc(L(LABELS.technology, locale))}</th></tr></thead><tbody>${referenceLayers
      .map((l) => `<tr><td>${esc(L(l.name, locale))}</td><td>${esc(L(l.description, locale))}</td><td>${esc(l.tech.join(", "))}</td></tr>`)
      .join("")}</tbody></table>`,
    `<h2>${esc(L(LABELS.principles, locale))}</h2>`,
    `<ul>${principles.map((p) => `<li><strong>${esc(L(p.title, locale))}:</strong> ${esc(L(p.body, locale))}</li>`).join("")}</ul>`,
    `<h1>5. ${esc(L(LABELS.delivery, locale))}</h1>`,
    `<ol>${deliveryProcess.map((s) => `<li><strong>${esc(L(s.title, locale))}:</strong> ${esc(L(s.body, locale))}</li>`).join("")}</ol>`,
    `<h2>${esc(L(LABELS.quality, locale))}</h2>`,
    `<ul>${proposal.qualityGates.map((q) => `<li>${esc(L(q, locale))}</li>`).join("")}</ul>`,
    `<h1>6. ${esc(L(LABELS.caseStudies, locale))}</h1>`,
    `<p class="note">${esc(L(LABELS.confidential, locale))}</p>`,
    ...flagshipProjects.map(
      (p) => `<h2>${esc(L(p.title, locale))}</h2>
<p class="meta">${esc(projectMeta(p, locale))}</p>
<p>${esc(L(p.summary, locale))}</p>
<ul>${p.highlights.slice(0, 2).map((h) => `<li>${esc(L(h, locale))}</li>`).join("")}</ul>`,
    ),
    `<h1>7. ${esc(L(LABELS.engagement, locale))}</h1>`,
    `<table><thead><tr><th style="width:18%">${esc(L(LABELS.model, locale))}</th><th style="width:25%">${esc(L(LABELS.bestFor, locale))}</th><th style="width:30%">${esc(L(LABELS.includes, locale))}</th><th>${esc(L(LABELS.commercial, locale))}</th></tr></thead><tbody>${proposal.engagementModels
      .map((m) => `<tr><td>${esc(L(m.name, locale))}</td><td>${esc(L(m.bestFor, locale))}</td><td>${esc(L(m.includes, locale))}</td><td>${esc(L(m.commercial, locale))}</td></tr>`)
      .join("")}</tbody></table>`,
    `<h1>8. ${esc(L(LABELS.governance, locale))}</h1>`,
    `<ul>${proposal.governance.map((g) => `<li>${esc(L(g, locale))}</li>`).join("")}</ul>`,
    `<h1>9. ${esc(L(LABELS.nextSteps, locale))}</h1>`,
    `<ol>${proposal.nextSteps.map((s) => `<li>${esc(L(s, locale))}</li>`).join("")}</ol>`,
    `<h2>${esc(L(LABELS.contact, locale))}</h2>`,
    contactHtml(locale),
  ];
  return wrapHtml(locale, "Proposal", parts.join("\n"));
}

function main() {
  mkdirSync(OUT_DIR, { recursive: true });
  const workDir = mkdtempSync(join(tmpdir(), "portfolio-pdf-"));
  const edgeProfile = join(workDir, "edge-profile");
  try {
    const builders = { CV: buildCvHtml, Resume: buildResumeHtml, Proposal: buildProposalHtml } as const;
    for (const [name, build] of Object.entries(builders)) {
      for (const locale of LOCALES) {
        const base = `${name}-${locale.toUpperCase()}`;
        const htmlPath = join(workDir, `${base}.html`);
        const pdfPath = join(OUT_DIR, `${base}.pdf`);
        writeFileSync(htmlPath, build(locale), "utf8");
        execFileSync(EDGE_PATH, [
          "--headless=new",
          "--disable-gpu",
          "--no-pdf-header-footer",
          `--user-data-dir=${edgeProfile}`,
          `--print-to-pdf=${pdfPath}`,
          `file:///${htmlPath.replace(/\\/g, "/")}`,
        ]);
        console.log(`wrote ${pdfPath}`);
      }
    }
  } finally {
    rmSync(workDir, { recursive: true, force: true });
  }
}

main();
