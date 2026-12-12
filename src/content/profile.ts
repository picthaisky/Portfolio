import type { ContactChannel, Experience, Locale, Localized, SkillGroup } from "./types";
import { L } from "@/lib/locale";

/**
 * Personal data comes from the owner's own public GitHub profile and previous portfolio (picthaisky/Portfolio).
 * Nothing here is invented: optional facts that are not published anywhere (LinkedIn, education) are left out
 * and their sections are hidden until they are added.
 */
export const profile = {
  // Thai pages use the romanized name; replace `th` with the Thai spelling if preferred.
  name: L("Supachai Nilcha", "Supachai Nilcha"),
  shortName: L("Supachai N.", "Supachai N."),
  headline: L("Software Engineer & Software Architect", "Software Engineer & Software Architect"),
  tagline: L(
    "I turn business workflows into enterprise systems that can be tested, delivered and operated.",
    "ผมเปลี่ยนกระบวนการทำงานทางธุรกิจให้เป็นระบบองค์กรที่ทดสอบได้ ส่งมอบได้ และดูแลได้จริง",
  ),
  summary: L(
    "Software engineer and architect with 12+ years in IT — from infrastructure and operations to designing and leading delivery of manufacturing, supply-chain, quality, HR and AI systems on .NET, React/Angular and a self-hosted DevSecOps platform.",
    "Software engineer และ architect ประสบการณ์ไอทีกว่า 12 ปี จากงานโครงสร้างพื้นฐานและปฏิบัติการ สู่การออกแบบและนำทีมส่งมอบระบบการผลิต ซัพพลายเชน คุณภาพ HR และ AI บน .NET, React/Angular และแพลตฟอร์ม DevSecOps แบบ self-hosted",
  ),
  about: [
    L(
      "I have worked in IT since 2014: first leading an IT team, then running hospital infrastructure, virtualization and disaster recovery, and since 2023 designing and building enterprise software. That operations background shapes how I architect — deployment, security, backup and day-two operations are designed in from the start.",
      "ผมทำงานด้านไอทีตั้งแต่ปี 2014 เริ่มจากหัวหน้าทีมไอที ต่อด้วยดูแลโครงสร้างพื้นฐาน virtualization และ disaster recovery ของโรงพยาบาล และตั้งแต่ปี 2023 ออกแบบและพัฒนาซอฟต์แวร์องค์กร ประสบการณ์ด้านปฏิบัติการทำให้ผมออกแบบโดยคิดเรื่อง deployment ความปลอดภัย backup และการดูแลระบบหลังขึ้นใช้งานตั้งแต่ต้น",
    ),
    L(
      "Today I design Clean Architecture / CQRS systems on .NET 10 with React 19 and Angular, integrate them with SAP, MES and payment providers, and run them through a standard Jenkins → SonarQube → Trivy → Harbor → Portainer pipeline that teams across the organization reuse.",
      "ปัจจุบันผมออกแบบระบบแนว Clean Architecture / CQRS บน .NET 10 คู่กับ React 19 และ Angular เชื่อมต่อกับ SAP, MES และผู้ให้บริการชำระเงิน และส่งมอบผ่าน pipeline มาตรฐาน Jenkins → SonarQube → Trivy → Harbor → Portainer ที่หลายทีมในองค์กรใช้ร่วมกัน",
    ),
    L(
      "I lead multi-developer teams through pull-request review, ADRs, quality gates and approval-controlled releases, and I use AI coding agents deliberately — with defined roles, written specs and the same tests and gates as human code.",
      "ผมนำทีมนักพัฒนาหลายคนด้วย pull-request review, ADR, quality gate และการ release ที่มีขั้นอนุมัติ และใช้ AI coding agent อย่างมีระบบ คือกำหนดบทบาท มี spec เป็นลายลักษณ์อักษร และผ่าน test และ gate ชุดเดียวกับโค้ดที่คนเขียน",
    ),
  ],
};

export const skillGroups: SkillGroup[] = [
  { name: L("Architecture", "สถาปัตยกรรม"), items: ["Clean Architecture", "DDD", "CQRS / MediatR", "Modular monolith", "Microservices", "API gateway (YARP)", "Transactional outbox", "Multi-tenancy", "Offline-first PWA", "ADRs"] },
  { name: L("Backend", "Backend"), items: ["C# / .NET 10", "ASP.NET Core", "EF Core", "SignalR", "MassTransit", "Python / FastAPI", "Go / Fiber", "Java / Spring Boot", "REST / OpenAPI"] },
  { name: L("Frontend", "Frontend"), items: ["React 19", "Angular 21", "Angular Material", "TypeScript", "TanStack Query", "Zustand", "Tailwind CSS", "PWA / IndexedDB", "React Native"] },
  { name: L("Data & integration", "ข้อมูลและการเชื่อมต่อ"), items: ["SQL Server", "PostgreSQL", "Oracle", "MySQL", "MongoDB", "Redis", "ClickHouse", "dbt", "RabbitMQ", "Kafka", "SAP RFC / ABAP", "OPC UA", "MinIO / S3"] },
  { name: L("AI", "AI"), items: ["LLM document extraction", "RAG", "LangGraph agents", "OCR", "XGBoost / scikit-learn", "AI-assisted engineering workflows"] },
  { name: L("DevSecOps & operations", "DevSecOps และการปฏิบัติการ"), items: ["Docker", "Jenkins", "GitHub Actions", "SonarQube", "Trivy / SBOM", "Gitleaks", "Harbor", "Portainer", "Kubernetes", "Nginx / IIS", "Prometheus / Grafana / Loki", "OpenTelemetry", "Proxmox VE", "Linux / Windows Server"] },
  { name: L("Quality", "คุณภาพ"), items: ["xUnit", "Testcontainers", "Architecture tests", "Contract tests", "Vitest", "Playwright", "k6"] },
];

export const experience: Experience[] = [
  {
    company: L("Kings Pack Industrial", "Kings Pack Industrial"),
    role: L("Full-Stack Software Developer", "นักพัฒนาซอฟต์แวร์ Full-Stack"),
    period: { from: "2023-07", to: "present" },
    points: [
      L("Design and deliver enterprise systems on .NET, React and Angular across manufacturing, supply chain, quality, HR and finance (see case studies).", "ออกแบบและส่งมอบระบบองค์กรบน .NET, React และ Angular ด้านการผลิต ซัพพลายเชน คุณภาพ HR และการเงิน (ดูกรณีศึกษา)"),
      L("Define the shared architecture, API-gateway/identity model and DevSecOps release pipeline used across teams.", "กำหนดสถาปัตยกรรมกลาง, โมเดล API gateway/identity และ DevSecOps release pipeline ที่หลายทีมใช้ร่วมกัน"),
      L("Design databases and APIs; review code, consult and mentor developers.", "ออกแบบฐานข้อมูลและ API, review โค้ด ให้คำปรึกษา และพัฒนานักพัฒนาในทีม"),
    ],
  },
  {
    company: L("SENIC (own business)", "SENIC (ธุรกิจของตัวเอง)"),
    role: L("Founder & Software Architect", "ผู้ก่อตั้งและ Software Architect"),
    period: { from: "2025-10", to: "present" },
    points: [
      L("Build multi-tenant SaaS products — billing/e-Tax, POS and a shared tenants & subscription control plane.", "พัฒนาผลิตภัณฑ์ SaaS แบบ multi-tenant ได้แก่ ระบบออกเอกสาร/e-Tax, POS และ control plane กลางสำหรับ tenant และ subscription"),
    ],
  },
  {
    company: L("Sriracha Cancer Alliance Hospital", "Sriracha Cancer Alliance Hospital"),
    role: L("IT System Administrator", "IT System Administrator"),
    period: { from: "2018", to: "2022" },
    points: [
      L("Designed and managed the hospital's IT infrastructure.", "ออกแบบและดูแลโครงสร้างพื้นฐานไอทีของโรงพยาบาล"),
      L("Led virtualization (Proxmox) and disaster-recovery planning.", "นำการวางระบบ virtualization (Proxmox) และแผน disaster recovery"),
    ],
  },
  {
    company: L("Rest At 88 Co., Ltd.", "Rest At 88 Co., Ltd."),
    role: L("IT Supervisor", "IT Supervisor"),
    period: { from: "2014", to: "2018" },
    points: [L("Led the IT team, technology planning and IT processes.", "นำทีมไอที วางแผนเทคโนโลยี และกระบวนการงานไอที")],
  },
];

/**
 * Degrees and certifications, newest first. Empty on purpose: none is published on GitHub. The section is
 * hidden on the website and in the documents while this list is empty.
 */
export const education: Localized[] = [];

/** Add a LinkedIn entry ({ id: "linkedin", ... }) here when a public profile URL is available. */
export const contactChannels: ContactChannel[] = [
  {
    id: "email",
    label: L("Email", "อีเมล"),
    value: L("picthaisky00@gmail.com", "picthaisky00@gmail.com"),
    href: "mailto:picthaisky00@gmail.com",
    showOnWebsite: true,
  },
  {
    id: "phone",
    label: L("Phone", "โทรศัพท์"),
    value: L("+66 99 179 5582", "099-179-5582"),
    href: "tel:+66991795582",
    // Listed in the downloadable documents but not in the site HTML, to reduce automated scraping.
    showOnWebsite: false,
  },
  {
    id: "github",
    label: L("GitHub", "GitHub"),
    value: L("github.com/picthaisky", "github.com/picthaisky"),
    href: "https://github.com/picthaisky",
    showOnWebsite: true,
  },
  {
    id: "location",
    label: L("Location", "ที่ตั้ง"),
    value: L("Chonburi, Thailand · open to remote and on-site work", "ชลบุรี ประเทศไทย · รับงานทั้งแบบ remote และ on-site"),
    showOnWebsite: true,
  },
];

export const websiteContactChannels = contactChannels.filter((c) => c.showOnWebsite);

export type DocumentKind = "cv" | "resume" | "proposal";

/** File names follow the "Firstname-Lastname-Document-LANG" convention recruiters expect when saving many CVs. */
export const DOCUMENT_FILE_PREFIX = "Supachai-Nilcha";
const DOCUMENT_TITLES: Record<DocumentKind, string> = { cv: "CV", resume: "Resume", proposal: "Proposal" };

export function documentFileName(kind: DocumentKind, locale: Locale, extension: "pdf" | "docx" = "pdf"): string {
  return `${DOCUMENT_FILE_PREFIX}-${DOCUMENT_TITLES[kind]}-${locale.toUpperCase()}.${extension}`;
}

/** Site-relative paths; prefix with the base path when rendering a raw link. */
export function documentPath(kind: DocumentKind, locale: Locale): string {
  return `/downloads/${documentFileName(kind, locale)}`;
}
