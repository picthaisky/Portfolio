import type { Locale } from "./types";

const en = {
  nav: {
    home: "Home",
    projects: "Projects",
    architecture: "Architecture",
    about: "About",
    contact: "Contact",
  },
  common: {
    skipToContent: "Skip to content",
    switchLanguage: "ภาษาไทย",
    switchLanguageLabel: "Switch to Thai",
    viewCaseStudy: "View case study",
    allProjects: "All projects",
    backToProjects: "Back to projects",
    downloads: "Downloads",
    cv: "CV",
    resume: "Resume",
    proposal: "Proposal",
    confidentialNote:
      "Client names, source code and internal data are withheld under confidentiality. Case studies describe the architecture and engineering approach only.",
    publicRepo: "Public repository",
    period: "Period",
    role: "Role",
    context: "Context",
    stack: "Tech stack",
  },
  home: {
    eyebrow: "Software Engineer · Software Architect",
    ctaProjects: "Explore case studies",
    ctaContact: "Start a conversation",
    statsTitle: "Measured from my GitHub activity",
    expertiseTitle: "What I build",
    flagshipTitle: "Flagship case studies",
    domainsTitle: "Domains delivered",
    approachTitle: "How I deliver",
  },
  projects: {
    title: "Projects",
    intro:
      "A curated catalogue of systems I designed and built. Enterprise work is shown as anonymized case studies.",
    filterAll: "All",
    filterLabel: "Filter by domain",
    empty: "No projects in this domain yet.",
    count: (n: number) => `${n} projects`,
    /** Passed to a client component, so it is a template rather than a function: {shown} and {total} are replaced. */
    showing: "Showing {shown} of {total} projects",
  },
  caseStudy: {
    problem: "Problem",
    solution: "Solution",
    architecture: "Architecture",
    engineering: "Engineering practices",
    management: "Delivery & management",
    highlights: "Highlights",
    decisions: "Key decisions & trade-offs",
    why: "Why",
    diagram: "Architecture overview",
    diagramCaption: "Concept-level view. Component names are generic; internal system names and hosts are omitted.",
    lanes: {
      clients: "Users & channels",
      edge: "Entry & identity",
      services: "Application",
      data: "Data & messaging",
      external: "Integrations",
    },
  },
  architecture: {
    title: "Architecture & engineering approach",
    intro:
      "The principles and reference architecture I apply across enterprise systems, distilled from the projects in this portfolio.",
    principlesTitle: "Principles",
    referenceTitle: "Reference architecture",
    processTitle: "Delivery process",
  },
  about: {
    title: "About",
    skillsTitle: "Skills",
    experienceTitle: "Experience",
    educationTitle: "Education & certifications",
  },
  contact: {
    title: "Let's work together",
    intro:
      "Available for architecture consulting, system development and technical leadership engagements.",
    channels: "Contact channels",
    documents: "Documents",
  },
  footer: {
    rights: "All rights reserved.",
  },
};

export type Dictionary = typeof en;

const th: Dictionary = {
  nav: {
    home: "หน้าแรก",
    projects: "ผลงาน",
    architecture: "สถาปัตยกรรม",
    about: "เกี่ยวกับ",
    contact: "ติดต่อ",
  },
  common: {
    skipToContent: "ข้ามไปยังเนื้อหา",
    switchLanguage: "English",
    switchLanguageLabel: "เปลี่ยนเป็นภาษาอังกฤษ",
    viewCaseStudy: "ดูกรณีศึกษา",
    allProjects: "ผลงานทั้งหมด",
    backToProjects: "กลับไปหน้าผลงาน",
    downloads: "ดาวน์โหลด",
    cv: "CV",
    resume: "Resume",
    proposal: "Proposal",
    confidentialNote:
      "ไม่เปิดเผยชื่อลูกค้า ซอร์สโค้ด และข้อมูลภายใน ตามข้อตกลงการรักษาความลับ กรณีศึกษาอธิบายเฉพาะแนวทางสถาปัตยกรรมและวิศวกรรม",
    publicRepo: "Repository สาธารณะ",
    period: "ช่วงเวลา",
    role: "บทบาท",
    context: "บริบท",
    stack: "เทคโนโลยี",
  },
  home: {
    eyebrow: "Software Engineer · Software Architect",
    ctaProjects: "ดูกรณีศึกษา",
    ctaContact: "เริ่มพูดคุย",
    statsTitle: "ตัวเลขจากประวัติการพัฒนาบน GitHub",
    expertiseTitle: "งานที่ผมสร้าง",
    flagshipTitle: "กรณีศึกษาหลัก",
    domainsTitle: "โดเมนธุรกิจที่ส่งมอบ",
    approachTitle: "แนวทางการส่งมอบงาน",
  },
  projects: {
    title: "ผลงาน",
    intro:
      "รวมระบบที่ผมออกแบบและพัฒนา งานขององค์กรนำเสนอในรูปแบบกรณีศึกษาที่ไม่เปิดเผยตัวตนลูกค้า",
    filterAll: "ทั้งหมด",
    filterLabel: "กรองตามโดเมน",
    empty: "ยังไม่มีผลงานในโดเมนนี้",
    count: (n: number) => `${n} โปรเจกต์`,
    showing: "แสดง {shown} จาก {total} โปรเจกต์",
  },
  caseStudy: {
    problem: "ปัญหา",
    solution: "แนวทางแก้ไข",
    architecture: "สถาปัตยกรรม",
    engineering: "แนวปฏิบัติด้านวิศวกรรม",
    management: "การส่งมอบและบริหารการพัฒนา",
    highlights: "จุดเด่น",
    decisions: "การตัดสินใจสำคัญและข้อแลกเปลี่ยน",
    why: "เหตุผล",
    diagram: "ภาพรวมสถาปัตยกรรม",
    diagramCaption: "ภาพระดับแนวคิด ใช้ชื่อส่วนประกอบแบบทั่วไป ไม่แสดงชื่อระบบภายในหรือ host",
    lanes: {
      clients: "ผู้ใช้และช่องทาง",
      edge: "ทางเข้าและการยืนยันตัวตน",
      services: "แอปพลิเคชัน",
      data: "ข้อมูลและ messaging",
      external: "ระบบที่เชื่อมต่อ",
    },
  },
  architecture: {
    title: "แนวทางสถาปัตยกรรมและวิศวกรรม",
    intro:
      "หลักการและสถาปัตยกรรมอ้างอิงที่ผมใช้กับระบบองค์กร สรุปจากโปรเจกต์ใน portfolio นี้",
    principlesTitle: "หลักการ",
    referenceTitle: "สถาปัตยกรรมอ้างอิง",
    processTitle: "กระบวนการส่งมอบงาน",
  },
  about: {
    title: "เกี่ยวกับผม",
    skillsTitle: "ทักษะ",
    experienceTitle: "ประสบการณ์ทำงาน",
    educationTitle: "การศึกษาและใบรับรอง",
  },
  contact: {
    title: "ร่วมงานกัน",
    intro:
      "พร้อมรับงานที่ปรึกษาด้านสถาปัตยกรรม พัฒนาระบบ และเป็นผู้นำทางเทคนิค",
    channels: "ช่องทางติดต่อ",
    documents: "เอกสาร",
  },
  footer: {
    rights: "สงวนลิขสิทธิ์",
  },
};

const dictionaries: Record<Locale, Dictionary> = { en, th };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
