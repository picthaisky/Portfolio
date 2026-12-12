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
  keywords,
  otherProjectsByDomain,
  principleTitles,
  projectMeta,
  resumeProjects,
} from "./document-content";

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
  const parts = contactParts(locale).map((c) => `${c.label}: ${c.value}`);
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

function makeDoc(kind: DocumentKind, locale: Locale, children: (Paragraph | Table)[]): Document {
  const { title, subject } = DOC_META[kind];
  return new Document({
    creator: profile.name.en,
    lastModifiedBy: profile.name.en,
    title: `${profile.name.en} — ${title}`,
    subject: L(subject, locale),
    description: L(profile.headline, locale),
    keywords: keywords(profile.headline.en, skillGroups.map((g) => g.items)),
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

/** Plain "Category: items" lines; applicant-tracking systems parse these more reliably than tables. */
const skillLines = (locale: Locale, opts: { size?: number; perGroup?: number } = {}) =>
  skillGroups.map(
    (g) =>
      new Paragraph({
        spacing: { after: 30 },
        children: [
          run(`${L(g.name, locale)}: `, { bold: true, size: opts.size }),
          run(g.items.slice(0, opts.perGroup).join(", "), { size: opts.size }),
        ],
      }),
  );

const educationSection = (locale: Locale): Paragraph[] =>
  education.length ? [heading(L(LABELS.education, locale)), ...education.map((e) => bullet(L(e, locale)))] : [];

// ---------- CV (full) ----------
function buildCv(locale: Locale): Document {
  const detailed = cvProjects();
  const others = otherProjectsByDomain(locale);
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
    para(principleTitles(principles.map((p) => L(p.title, locale))), { after: 100 }),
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
    // One line per domain keeps the full catalogue visible without pushing the CV past four pages.
    children.push(heading(L(LABELS.otherProjects, locale)), ...others.map((o) => bullet([run(`${o.domain}: `, { bold: true }), run(o.titles)])));
  }
  children.push(...educationSection(locale));
  return makeDoc("cv", locale, children);
}

// ---------- Resume (1 page) ----------
function buildResume(locale: Locale): Document {
  const top = resumeProjects();
  const children: (Paragraph | Table)[] = [
    ...nameBlock(locale),
    heading(L(LABELS.summary, locale)),
    para(L(profile.summary, locale), { after: 60 }),
    heading(L(LABELS.experience, locale)),
    // One line per role keeps six roles on one page; achievements are in the CV and the selected projects below.
    ...experience.map((e) =>
      bullet([run(`${L(e.role, locale)} · ${L(e.company, locale)} `, { bold: true, size: 19 }), run(`(${formatPeriod(e.period, locale)})`, { size: 19, color: MUTED })]),
    ),
    heading(L(LABELS.skills, locale)),
    ...skillLines(locale, { size: 19, perGroup: RESUME_SKILLS_PER_GROUP }),
    heading(L(LABELS.selected, locale)),
    ...top.map((p) =>
      bullet([
        run(`${L(p.title, locale)} — `, { bold: true, size: 19 }),
        // No stack tags here: they repeat the Skills section and cost a line per project.
        run(L(p.summary, locale), { size: 19 }),
      ]),
    ),
    ...educationSection(locale),
  ];
  return makeDoc("resume", locale, children);
}

// ---------- Proposal ----------
function buildProposal(locale: Locale): Document {
  const today = documentDate(locale);
  const children: (Paragraph | Table)[] = [
    new Paragraph({ spacing: { before: 2400 }, children: [] }),
    new Paragraph({ heading: HeadingLevel.TITLE, children: [run(L(proposal.title, locale))] }),
    para(L(proposal.subtitle, locale), { size: 26, color: ACCENT, after: 600 }),
    labelled(L(LABELS.preparedFor, locale), L(LABELS.audience, locale)),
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
      ...p.highlights.slice(0, PROPOSAL_HIGHLIGHTS_PER_PROJECT).map((h) => bullet(L(h, locale))),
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
