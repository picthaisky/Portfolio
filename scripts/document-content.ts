/**
 * What goes into the CV, Resume and Proposal, shared by both generators:
 *  - scripts/build-docs.ts  → .docx (+ PDF through LibreOffice, scripts/build-docs.sh)
 *  - scripts/build-pdfs.ts  → PDF through a headless browser (no LibreOffice needed, works on Windows)
 * Layout lives in each generator; labels, selection and ordering live here so the two outputs stay in step.
 */
import type { CaseStudyProject, Locale, Localized, Project } from "../src/content/types";
import { formatPeriod } from "../src/lib/locale";
import { documentContactChannels, type DocumentKind } from "../src/content/profile";
import { getFlagship, listedProjects } from "../src/content/projects";
import { domains } from "../src/content/domains";
import { proposal } from "../src/content/proposal";

export const L = (text: Localized, locale: Locale): string => text[locale];

export const LABELS = {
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
  audience: { en: "The company and all clients", th: "บริษัทและลูกค้าทุกท่าน" },
  date: { en: "Date", th: "วันที่" },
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

export const DOC_META: Record<DocumentKind, { title: string; subject: Localized }> = {
  cv: { title: "Curriculum Vitae", subject: { en: "Curriculum vitae", th: "ประวัติการทำงานฉบับเต็ม" } },
  resume: { title: "Resume", subject: { en: "One-page resume", th: "เรซูเม่ฉบับหนึ่งหน้า" } },
  proposal: { title: "Proposal", subject: proposal.title },
};

// Content budgets that keep the CV at four pages and the Resume on one page (A4).
export const CV_HIGHLIGHTS_PER_PROJECT = 2;
export const PROPOSAL_HIGHLIGHTS_PER_PROJECT = 2;
/** The Resume lists the leading skills of each group; the CV lists all of them. */
export const RESUME_SKILLS_PER_GROUP = 7;

/** Chosen for breadth (enterprise, manufacturing, logistics, AI, platform, own SaaS) rather than listing order; nine keep the CV at four pages. */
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
];
const RESUME_FEATURED = ["enterprise-back-office-portal", "manufacturing-execution-system", "ai-tax-invoice-capture", "senic-cloud-accounting"];

function featured(slugs: string[]): CaseStudyProject[] {
  return slugs.map((slug) => {
    const project = getFlagship(slug);
    if (!project) throw new Error(`Featured project "${slug}" is not a case study in src/content.`);
    return project;
  });
}

export const cvProjects = (): CaseStudyProject[] => featured(CV_FEATURED);
export const resumeProjects = (): CaseStudyProject[] => featured(RESUME_FEATURED);

/** Every other listed project, grouped by domain, as "Domain: title · title" lines. */
export function otherProjectsByDomain(locale: Locale): { domain: string; titles: string }[] {
  const shown = new Set(CV_FEATURED);
  const others = listedProjects.filter((p) => !shown.has(p.slug));
  return domains.flatMap((d) => {
    const inDomain = others.filter((p) => p.domain === d.id);
    return inDomain.length ? [{ domain: L(d.name, locale), titles: inDomain.map((p) => L(p.title, locale)).join(" · ") }] : [];
  });
}

export const projectMeta = (p: Project, locale: Locale): string =>
  `${L(p.context, locale)}  ·  ${formatPeriod(p.period, locale)}  ·  ${L(p.role, locale)}`;

export const contactParts = (locale: Locale): { label: string; value: string }[] =>
  documentContactChannels.map((c) => ({ label: L(c.label, locale), value: L(c.value, locale) }));

/** CV shows principle titles only; the full explanations are in the Proposal and on the website's architecture page. */
export const principleTitles = (titles: string[]): string => titles.join(" · ");

export const keywords = (headline: string, skills: string[][]): string => [headline, ...skills.flatMap((g) => g.slice(0, 3))].join(", ");

export function documentDate(locale: Locale, date = new Date()): string {
  return new Intl.DateTimeFormat(locale === "th" ? "th-TH" : "en-US", { dateStyle: "long" }).format(date);
}
