/**
 * Generates the CV, Resume and Proposal (TH + EN) as .docx from the same content modules the website uses,
 * so documents and site never drift. PDFs are produced afterwards by scripts/build-docs.sh (LibreOffice).
 *
 * Usage: npx tsx scripts/build-docs.ts <outDir>
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  HeadingLevel,
  LevelFormat,
  Packer,
  PageBreak,
  PageNumber,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
  type IRunOptions,
} from "docx";
import { LOCALES, type CaseStudyProject, type Locale, type Localized, type Project } from "../src/content/types";
import { formatPeriod } from "../src/lib/locale";
import { contactChannels, documentFileName, education, experience, profile, skillGroups, type DocumentKind } from "../src/content/profile";
import { flagshipProjects, getFlagship, listedProjects } from "../src/content/projects";
import { portfolioStats } from "../src/content/stats";
import { deliveryProcess, principles, referenceLayers } from "../src/content/approach";
import { proposal } from "../src/content/proposal";
import { domains } from "../src/content/domains";

const outDir = process.argv[2];
if (!outDir) {
  console.error("Usage: tsx scripts/build-docs.ts <outDir>");
  process.exit(1);
}

// ---------- typography ----------
const FONT = { ascii: "Noto Sans", hAnsi: "Noto Sans", cs: "Noto Sans Thai", eastAsia: "Noto Sans Thai" };
const ACCENT = "0F766E";
const INK = "0F172A";
const MUTED = "475569";
const A4 = { width: 11906, height: 16838 };
const MARGIN = 1080; // 0.75"
const CONTENT_WIDTH = A4.width - MARGIN * 2;

const L = (text: Localized, locale: Locale) => text[locale];

const LABELS = {
  summary: { en: "Professional Summary", th: "สรุปโปรไฟล์" },
  skills: { en: "Technical Skills", th: "ทักษะทางเทคนิค" },
  selected: { en: "Selected Projects", th: "ผลงานที่คัดสรร" },
  otherProjects: { en: "Additional Systems Delivered", th: "ระบบอื่น ๆ ที่ส่งมอบ" },
  leadership: { en: "Architecture & Engineering Management", th: "การออกแบบสถาปัตยกรรมและบริหารการพัฒนา" },
  experience: { en: "Experience", th: "ประสบการณ์ทำงาน" },
  education: { en: "Education & Certifications", th: "การศึกษาและใบรับรอง" },
  stack: { en: "Stack", th: "เทคโนโลยี" },
  highlights: { en: "Highlights", th: "จุดเด่น" },
  role: { en: "Role", th: "บทบาท" },
  confidential: {
    en: "Client names and source code are withheld under confidentiality; projects are described at architecture level.",
    th: "ไม่เปิดเผยชื่อลูกค้าและซอร์สโค้ดตามข้อตกลงการรักษาความลับ ผลงานอธิบายในระดับสถาปัตยกรรม",
  },
  page: { en: "Page", th: "หน้า" },
  preparedBy: { en: "Prepared by", th: "จัดทำโดย" },
  preparedFor: { en: "Prepared for", th: "เสนอต่อ" },
  date: { en: "Date", th: "วันที่" },
  prospects: { en: "Prospective clients and partners", th: "ลูกค้าและพันธมิตรที่สนใจ" },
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
  commercial: { en: "Pricing basis", th: "หลักการคิดราคา" },
  phases: { en: "Typical Delivery Phases", th: "ขั้นตอนการส่งมอบโดยทั่วไป" },
  phase: { en: "Phase", th: "ขั้นตอน" },
  outcome: { en: "Outcome", th: "ผลลัพธ์" },
  assumptions: { en: "Assumptions", th: "สมมติฐาน" },
  exclusions: { en: "Exclusions", th: "สิ่งที่ไม่รวมในขอบเขต" },
  governance: { en: "Project Governance & Communication", th: "การกำกับโครงการและการสื่อสาร" },
  nextSteps: { en: "Next Steps", th: "ขั้นตอนถัดไป" },
  contact: { en: "Contact", th: "ติดต่อ" },
  layer: { en: "Layer", th: "ชั้น" },
  responsibility: { en: "Responsibility", th: "หน้าที่" },
  technology: { en: "Technology", th: "เทคโนโลยี" },
  byNumbers: { en: "By the numbers", th: "ตัวเลขสำคัญ" },
} satisfies Record<string, Localized>;

// ---------- primitives ----------
const run = (text: string, opts: IRunOptions = {}) => new TextRun({ text, font: FONT, ...opts });

const para = (
  text: string,
  opts: { size?: number; color?: string; bold?: boolean; italics?: boolean; after?: number; keepNext?: boolean; align?: (typeof AlignmentType)[keyof typeof AlignmentType] } = {},
) =>
  new Paragraph({
    alignment: opts.align,
    keepNext: opts.keepNext,
    spacing: { after: opts.after ?? 80, line: 276 },
    children: [run(text, { size: opts.size, color: opts.color, bold: opts.bold, italics: opts.italics })],
  });

const bullet = (children: TextRun[] | string, level = 0) =>
  new Paragraph({
    numbering: { reference: "bullets", level },
    spacing: { after: 40, line: 264 },
    children: typeof children === "string" ? [run(children)] : children,
  });

const heading = (text: string, level: 1 | 2 = 1) =>
  new Paragraph({
    heading: level === 1 ? HeadingLevel.HEADING_1 : HeadingLevel.HEADING_2,
    children: [run(text)],
    ...(level === 1
      ? { border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: ACCENT, space: 2 } } }
      : {}),
  });

const labelled = (label: string, value: string) =>
  new Paragraph({
    spacing: { after: 40 },
    children: [run(`${label}: `, { bold: true, color: MUTED, size: 18 }), run(value, { size: 18, color: MUTED })],
  });

function table(columns: { header: string; width: number }[], rows: string[][]): Table {
  const border = { style: BorderStyle.SINGLE, size: 4, color: "CBD5E1" };
  const borders = { top: border, bottom: border, left: border, right: border };
  const cell = (text: string, width: number, header: boolean) =>
    new TableCell({
      width: { size: width, type: WidthType.DXA },
      borders,
      shading: header ? { type: ShadingType.CLEAR, fill: "E6F4F1", color: "auto" } : undefined,
      margins: { top: 60, bottom: 60, left: 100, right: 100 },
      children: [new Paragraph({ children: [run(text, { bold: header, size: 18 })] })],
    });
  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: columns.map((c) => c.width),
    rows: [
      new TableRow({ tableHeader: true, children: columns.map((c) => cell(c.header, c.width, true)) }),
      ...rows.map((r) => new TableRow({ children: r.map((v, i) => cell(v, columns[i].width, false)) })),
    ],
  });
}

function contactLine(locale: Locale): Paragraph {
  const parts = contactChannels.map((c) => `${L(c.label, locale)}: ${L(c.value, locale)}`);
  return new Paragraph({
    alignment: AlignmentType.LEFT,
    spacing: { after: 160 },
    children: [run(parts.join("  ·  "), { size: 18, color: MUTED })],
  });
}

function nameBlock(locale: Locale): Paragraph[] {
  return [
    new Paragraph({ heading: HeadingLevel.TITLE, children: [run(L(profile.name, locale))] }),
    para(L(profile.headline, locale), { size: 24, color: ACCENT, bold: true, after: 60 }),
    contactLine(locale),
  ];
}

const DOC_META: Record<DocumentKind, { title: string; subject: Localized }> = {
  cv: { title: "Curriculum Vitae", subject: { en: "Curriculum vitae", th: "ประวัติการทำงานฉบับเต็ม" } },
  resume: { title: "Resume", subject: { en: "One-page resume", th: "เรซูเม่ฉบับหนึ่งหน้า" } },
  proposal: { title: "Proposal", subject: proposal.title },
};

function makeDoc(kind: DocumentKind, locale: Locale, children: (Paragraph | Table)[]): Document {
  const { title, subject } = DOC_META[kind];
  return new Document({
    creator: profile.name.en,
    lastModifiedBy: profile.name.en,
    title: `${profile.name.en} — ${title}`,
    subject: L(subject, locale),
    description: L(profile.headline, locale),
    keywords: [profile.headline.en, ...skillGroups.flatMap((g) => g.items.slice(0, 3))].join(", "),
    styles: {
      default: { document: { run: { font: FONT, size: 20, color: INK } } },
      paragraphStyles: [
        {
          id: "Title",
          name: "Title",
          basedOn: "Normal",
          run: { font: FONT, size: 44, bold: true, color: INK },
          paragraph: { spacing: { before: 0, after: 40 }, keepNext: true },
        },
        {
          id: "Heading1",
          name: "Heading 1",
          basedOn: "Normal",
          next: "Normal",
          quickFormat: true,
          run: { font: FONT, size: 26, bold: true, color: ACCENT },
          paragraph: { spacing: { before: 240, after: 100 }, keepNext: true, outlineLevel: 0 },
        },
        {
          id: "Heading2",
          name: "Heading 2",
          basedOn: "Normal",
          next: "Normal",
          quickFormat: true,
          run: { font: FONT, size: 22, bold: true, color: INK },
          paragraph: { spacing: { before: 160, after: 60 }, keepNext: true, outlineLevel: 1 },
        },
      ],
    },
    numbering: {
      config: [
        {
          reference: "bullets",
          levels: [0, 1].map((level) => ({
            level,
            format: LevelFormat.BULLET,
            text: level === 0 ? "•" : "–",
            alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 360 + level * 360, hanging: 240 } } },
          })),
        },
        {
          reference: "steps",
          levels: [
            {
              level: 0,
              format: LevelFormat.DECIMAL,
              text: "%1.",
              alignment: AlignmentType.LEFT,
              style: { paragraph: { indent: { left: 360, hanging: 300 } } },
            },
          ],
        },
      ],
    },
    sections: [
      {
        properties: { page: { size: A4, margin: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN } } },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  run(`${L(profile.name, locale)} · ${title} · ${L(LABELS.page, locale)} `, { size: 16, color: MUTED }),
                  new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 16, color: MUTED }),
                ],
              }),
            ],
          }),
        },
        children,
      },
    ],
  });
}

const projectMeta = (p: Project, locale: Locale) =>
  `${L(p.context, locale)}  ·  ${formatPeriod(p.period, locale)}  ·  ${L(p.role, locale)}`;

// Content budgets that keep the CV at ~4 pages and the Resume on one page (A4).
const CV_HIGHLIGHTS_PER_PROJECT = 2;
const RESUME_STACK_TAGS = 3;

/** Chosen for breadth (enterprise, manufacturing, logistics, AI, platform, own SaaS) rather than listing order. */
const CV_FEATURED = [
  "enterprise-back-office-portal",
  "manufacturing-execution-system",
  "warehouse-control-system",
  "export-shipping-platform",
  "procurement-control-tower",
  "ai-tax-invoice-capture",
  "audit-capa-qms",
  "devsecops-platform",
  "senic-cloud-accounting",
  "factory-performance-monitor",
];
const RESUME_FEATURED = ["enterprise-back-office-portal", "manufacturing-execution-system", "ai-tax-invoice-capture", "senic-cloud-accounting"];

function featured(slugs: string[]): CaseStudyProject[] {
  return slugs.map((slug) => {
    const project = getFlagship(slug);
    if (!project) throw new Error(`Featured project "${slug}" is not a case study in src/content.`);
    return project;
  });
}

/** Plain "Category: items" lines; applicant-tracking systems parse these more reliably than tables. */
const skillLines = (locale: Locale, size?: number) =>
  skillGroups.map(
    (g) =>
      new Paragraph({
        spacing: { after: 30 },
        children: [run(`${L(g.name, locale)}: `, { bold: true, size }), run(g.items.join(", "), { size })],
      }),
  );

const educationSection = (locale: Locale): Paragraph[] =>
  education.length ? [heading(L(LABELS.education, locale)), ...education.map((e) => bullet(L(e, locale)))] : [];

// ---------- CV (full) ----------
function buildCv(locale: Locale): Document {
  const detailed = featured(CV_FEATURED);
  const detailedSlugs = new Set(detailed.map((p) => p.slug));
  const others = listedProjects.filter((p) => !detailedSlugs.has(p.slug));
  const children: (Paragraph | Table)[] = [
    ...nameBlock(locale),
    heading(L(LABELS.summary, locale)),
    ...profile.about.map((p) => para(L(p, locale), { after: 100 })),
    heading(L(LABELS.byNumbers, locale), 2),
    ...portfolioStats.map((s) => bullet([run(`${s.value} `, { bold: true }), run(L(s.label, locale))])),
    heading(L(LABELS.experience, locale)),
    ...experience.flatMap((e) => [
      heading(`${L(e.role, locale)} · ${L(e.company, locale)}`, 2),
      para(formatPeriod(e.period, locale), { size: 18, color: MUTED, after: 40, keepNext: true }),
      ...e.points.map((x) => bullet(L(x, locale))),
    ]),
    heading(L(LABELS.skills, locale)),
    ...skillLines(locale),
    // Domain coverage appears once, in "Additional Systems Delivered", to keep the CV within four pages.
    heading(L(LABELS.leadership, locale)),
    ...principles.map((p) => bullet([run(`${L(p.title, locale)}: `, { bold: true }), run(L(p.body, locale))])),
    heading(L(LABELS.selected, locale)),
    para(L(LABELS.confidential, locale), { size: 16, italics: true, color: MUTED }),
  ];
  for (const p of detailed) {
    children.push(
      heading(L(p.title, locale), 2),
      para(projectMeta(p, locale), { size: 18, color: MUTED, after: 60, keepNext: true }),
      para(L(p.summary, locale), { after: 60 }),
      // Highlights are short tags, so one line per project keeps every fact within the four-page budget.
      labelled(L(LABELS.highlights, locale), p.highlights.slice(0, CV_HIGHLIGHTS_PER_PROJECT).map((h) => L(h, locale)).join(" · ")),
      labelled(L(LABELS.stack, locale), p.stack.join(", ")),
    );
  }
  if (others.length) {
    // One line per domain keeps the full catalogue visible without pushing the CV past ~4 pages.
    children.push(heading(L(LABELS.otherProjects, locale)));
    for (const d of domains) {
      const inDomain = others.filter((p) => p.domain === d.id);
      if (!inDomain.length) continue;
      children.push(
        bullet([
          run(`${L(d.name, locale)}: `, { bold: true }),
          run(inDomain.map((p) => L(p.title, locale)).join(" · ")),
        ]),
      );
    }
  }
  children.push(...educationSection(locale));
  return makeDoc("cv", locale, children);
}

// ---------- Resume (1 page) ----------
function buildResume(locale: Locale): Document {
  const top = featured(RESUME_FEATURED);
  const children: (Paragraph | Table)[] = [
    ...nameBlock(locale),
    heading(L(LABELS.summary, locale)),
    para(L(profile.summary, locale), { after: 60 }),
    heading(L(LABELS.experience, locale)),
    ...experience.flatMap((e) => [
      bullet([run(`${L(e.role, locale)} · ${L(e.company, locale)} `, { bold: true, size: 19 }), run(`(${formatPeriod(e.period, locale)})`, { size: 19, color: MUTED })]),
      // Current roles carry one achievement line; earlier roles stay as one line each to fit a single page.
      ...(e.period.to === "present" ? e.points.slice(0, 1).map((x) => bullet([run(L(x, locale), { size: 18 })], 1)) : []),
    ]),
    heading(L(LABELS.skills, locale)),
    ...skillLines(locale, 19),
    heading(L(LABELS.selected, locale)),
    ...top.map((p) =>
      bullet([
        run(`${L(p.title, locale)} — `, { bold: true, size: 19 }),
        run(`${L(p.summary, locale)} `, { size: 19 }),
        run(`[${p.stack.slice(0, RESUME_STACK_TAGS).join(", ")}]`, { size: 17, color: MUTED }),
      ]),
    ),
    ...educationSection(locale),
  ];
  return makeDoc("resume", locale, children);
}

// ---------- Proposal ----------
function buildProposal(locale: Locale): Document {
  const today = new Intl.DateTimeFormat(locale === "th" ? "th-TH" : "en-US", { dateStyle: "long" }).format(new Date());
  const children: (Paragraph | Table)[] = [
    new Paragraph({ spacing: { before: 2400 }, children: [] }),
    new Paragraph({ heading: HeadingLevel.TITLE, children: [run(L(proposal.title, locale))] }),
    para(L(proposal.subtitle, locale), { size: 26, color: ACCENT, after: 600 }),
    labelled(L(LABELS.preparedFor, locale), L(LABELS.prospects, locale)),
    labelled(L(LABELS.preparedBy, locale), `${L(profile.name, locale)} — ${L(profile.headline, locale)}`),
    labelled(L(LABELS.date, locale), today),
    new Paragraph({ children: [new PageBreak()] }),

    heading(`1. ${L(LABELS.execSummary, locale)}`),
    ...proposal.executiveSummary.map((p) => para(L(p, locale), { after: 100 })),
    heading(L(LABELS.byNumbers, locale), 2),
    ...portfolioStats.map((s) => bullet([run(`${s.value} `, { bold: true }), run(L(s.label, locale))])),

    heading(`2. ${L(LABELS.problems, locale)}`),
    ...proposal.problemsWeSolve.flatMap((x) => [bullet([run(`${L(x.title, locale)}: `, { bold: true }), run(L(x.body, locale))])]),

    heading(`3. ${L(LABELS.services, locale)}`),
    ...proposal.services.flatMap((s) => [heading(L(s.title, locale), 2), para(L(s.body, locale))]),

    heading(`4. ${L(LABELS.architecture, locale)}`),
    table(
      [
        { header: L(LABELS.layer, locale), width: 2200 },
        { header: L(LABELS.responsibility, locale), width: 4200 },
        { header: L(LABELS.technology, locale), width: CONTENT_WIDTH - 6400 },
      ],
      referenceLayers.map((l) => [L(l.name, locale), L(l.description, locale), l.tech.join(", ")]),
    ),
    heading(L(LABELS.principles, locale), 2),
    ...principles.map((p) => bullet([run(`${L(p.title, locale)}: `, { bold: true }), run(L(p.body, locale))])),

    heading(`5. ${L(LABELS.delivery, locale)}`),
    ...deliveryProcess.map(
      (s) =>
        new Paragraph({
          numbering: { reference: "steps", level: 0 },
          spacing: { after: 60 },
          children: [run(`${L(s.title, locale)}: `, { bold: true }), run(L(s.body, locale))],
        }),
    ),
    heading(L(LABELS.quality, locale), 2),
    ...proposal.qualityGates.map((q) => bullet(L(q, locale))),

    heading(`6. ${L(LABELS.caseStudies, locale)}`),
    para(L(LABELS.confidential, locale), { size: 16, italics: true, color: MUTED }),
    ...flagshipProjects.flatMap((p) => [
      heading(L(p.title, locale), 2),
      para(projectMeta(p, locale), { size: 18, color: MUTED, after: 40, keepNext: true }),
      para(L(p.summary, locale), { after: 40 }),
      ...p.highlights.slice(0, 2).map((h) => bullet(L(h, locale))),
    ]),

    heading(`7. ${L(LABELS.engagement, locale)}`),
    table(
      [
        { header: L(LABELS.model, locale), width: 2000 },
        { header: L(LABELS.bestFor, locale), width: 2600 },
        { header: L(LABELS.includes, locale), width: 3000 },
        { header: L(LABELS.commercial, locale), width: CONTENT_WIDTH - 7600 },
      ],
      proposal.engagementModels.map((m) => [L(m.name, locale), L(m.bestFor, locale), L(m.includes, locale), L(m.commercial, locale)]),
    ),

    heading(L(LABELS.phases, locale), 2),
    table(
      [
        { header: L(LABELS.phase, locale), width: 2600 },
        { header: L(LABELS.outcome, locale), width: CONTENT_WIDTH - 2600 },
      ],
      proposal.deliveryPhases.map((ph) => [L(ph.name, locale), L(ph.outcome, locale)]),
    ),
    heading(L(LABELS.assumptions, locale), 2),
    ...proposal.assumptions.map((a) => bullet(L(a, locale))),
    heading(L(LABELS.exclusions, locale), 2),
    ...proposal.exclusions.map((x) => bullet(L(x, locale))),

    heading(`8. ${L(LABELS.governance, locale)}`),
    ...proposal.governance.map((g) => bullet(L(g, locale))),

    heading(`9. ${L(LABELS.nextSteps, locale)}`),
    ...proposal.nextSteps.map(
      // A distinct instance restarts numbering at 1 instead of continuing the delivery-process list.
      (s) => new Paragraph({ numbering: { reference: "steps", level: 0, instance: 2 }, spacing: { after: 60 }, children: [run(L(s, locale))] }),
    ),
    heading(L(LABELS.contact, locale), 2),
    contactLine(locale),
  ];
  return makeDoc("proposal", locale, children);
}

// ---------- write ----------
async function main() {
  mkdirSync(outDir, { recursive: true });
  const builders: Record<DocumentKind, (locale: Locale) => Document> = { cv: buildCv, resume: buildResume, proposal: buildProposal };
  for (const [kind, build] of Object.entries(builders) as [DocumentKind, (locale: Locale) => Document][]) {
    for (const locale of LOCALES) {
      // Same name as the website's download links, so a rename cannot break them.
      const file = join(outDir, documentFileName(kind, locale, "docx"));
      writeFileSync(file, await Packer.toBuffer(build(locale)));
      console.log(`wrote ${file}`);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
