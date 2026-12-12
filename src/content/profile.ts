import type { ContactChannel, Experience, Locale, Localized, SkillGroup } from "./types";
import { L } from "@/lib/locale";

/**
 * Personal data comes from the owner: their public GitHub profile, previous portfolio (picthaisky/Portfolio) and
 * their own edits to this file (experience, education, contact details). Nothing here is invented.
 */
export const profile = {
  // Thai pages use the romanized name; replace `th` with the Thai spelling if preferred.
  name: L("Supachai Nilcha", "Supachai Nilcha"),
  shortName: L("Supachai Nilcha", "Supachai Nilcha"),
  headline: L("Software Engineer & Software Architect", "Software Engineer & Software Architect"),
  tagline: L(
    "I turn business workflows into enterprise systems that can be tested, delivered and operated.",
    "ผมเปลี่ยนกระบวนการทำงานทางธุรกิจให้เป็นระบบองค์กรที่ทดสอบได้ ส่งมอบได้ และดูแลได้จริง",
  ),
  summary: L(
    "Software engineer and architect with 17+ years in IT — from infrastructure and operations to designing and leading delivery of manufacturing, supply-chain, quality, HR and AI systems on .NET, React/Angular and a self-hosted DevSecOps platform.",
    "Software engineer และ architect ประสบการณ์ไอทีกว่า 17 ปี จากงานโครงสร้างพื้นฐานและปฏิบัติการ สู่การออกแบบและนำทีมส่งมอบระบบการผลิต ซัพพลายเชน คุณภาพ HR และ AI บน .NET, React/Angular และแพลตฟอร์ม DevSecOps แบบ self-hosted",
  ),
  about: [
    L(
      "I have worked in IT since 2009: first in computer and network support, then leading an IT team, then running hospital infrastructure, virtualization and disaster recovery, and since 2022 designing and building enterprise software. That operations background shapes how I architect — deployment, security, backup and day-two operations are designed in from the start.",
      "ผมทำงานด้านไอทีตั้งแต่ปี 2552 เริ่มจากดูแลระบบคอมพิวเตอร์และเครือข่าย ต่อด้วยหัวหน้าทีมไอที ดูแลโครงสร้างพื้นฐาน virtualization และ disaster recovery ของโรงพยาบาล และตั้งแต่ปี 2565 ออกแบบและพัฒนาซอฟต์แวร์องค์กร ประสบการณ์ด้านปฏิบัติการทำให้ผมออกแบบโดยคิดเรื่อง deployment ความปลอดภัย backup และการดูแลระบบหลังขึ้นใช้งานตั้งแต่ต้น",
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

/** Items are ordered by importance: the one-page Resume shows only the leading ones of each group. */
export const skillGroups: SkillGroup[] = [
  { name: L("Architecture", "สถาปัตยกรรม"), items: ["Clean Architecture", "DDD", "CQRS / MediatR", "Microservices", "Modular monolith", "Multi-tenancy", "ADRs", "API gateway (YARP)", "Transactional outbox", "Offline-first PWA"] },
  { name: L("Backend", "Backend"), items: ["C# / .NET 10", "ASP.NET Core", "EF Core", "Java / Spring Boot", "Python / FastAPI", "Go / Fiber", "SignalR", "REST / OpenAPI", "MassTransit"] },
  { name: L("Frontend", "Frontend"), items: ["React 19", "Angular 21", "TypeScript", "Angular Material", "Tailwind CSS", "PWA / IndexedDB", "React Native", "TanStack Query", "Zustand"] },
  { name: L("Data & integration", "ข้อมูลและการเชื่อมต่อ"), items: ["SQL Server", "PostgreSQL", "Oracle", "SAP RFC / ABAP", "RabbitMQ", "Kafka", "Redis", "MySQL", "MongoDB", "ClickHouse", "dbt", "OPC UA", "MinIO / S3"] },
  { name: L("AI", "AI"), items: ["LLM document extraction", "RAG", "LangGraph agents", "OCR", "XGBoost / scikit-learn", "AI-assisted engineering workflows"] },
  { name: L("DevSecOps & operations", "DevSecOps และการปฏิบัติการ"), items: ["Docker", "Kubernetes", "Jenkins", "GitHub Actions", "SonarQube", "Trivy / SBOM", "Harbor", "Prometheus / Grafana / Loki", "Gitleaks", "Portainer", "Nginx / IIS", "OpenTelemetry", "Proxmox VE", "Linux / Windows Server"] },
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
    role: L("Founder & SaaS Architect", "ผู้ก่อตั้งและ SaaS Architect"),
    period: { from: "2025", to: "present" },
    points: [
      L("Build multi-tenant SaaS products — billing/e-Tax, POS and a shared tenants & subscription control plane.", "พัฒนาผลิตภัณฑ์ SaaS แบบ multi-tenant ได้แก่ ระบบออกเอกสาร/e-Tax, POS และ control plane กลางสำหรับ tenant และ subscription"),
    ],
  },
  {
    company: L("VPRO DEV Co., Ltd.", "บริษัท วีโปร เดฟ จำกัด (VPRO DEV)"),
    role: L("Software Developer", "Software Developer"),
    period: { from: "2022", to: "2023" },
    points: [
      L("Designed, developed and tested enterprise web applications and APIs from system analyst specifications using C# / ASP.NET 6, Java / Spring Boot, Python / Django, React and Docker.", "ออกแบบ พัฒนา และทดสอบเว็บแอปพลิเคชันและ API ตามสเปกของ SA และลูกค้า ด้วย C# / ASP.NET 6, Java / Spring Boot, Python / Django, React และ Docker"),
      L("Worked across SQL Server, MySQL, Oracle and MongoDB databases.", "พัฒนาระบบร่วมกับฐานข้อมูล SQL Server, MySQL, Oracle และ MongoDB"),
    ],
  },
  {
    company: L("Sriracha Cancer Alliance Hospital", "โรงพยาบาลมะเร็งศรีราชา (Sriracha Cancer Alliance Hospital)"),
    role: L("IT System Administrator", "IT System Administrator"),
    period: { from: "2019", to: "2022" },
    points: [
      L("Designed and managed the hospital's IT infrastructure, LAN/WAN, databases and security compliance.", "ออกแบบและดูแลโครงสร้างพื้นฐานไอทีของโรงพยาบาล ระบบเครือข่าย LAN/WAN ฐานข้อมูล และความปลอดภัย"),
      L("Led virtualization (Proxmox) and disaster-recovery / business-continuity planning.", "นำการวางระบบ virtualization (Proxmox) และแผน disaster recovery / ความต่อเนื่องทางธุรกิจ"),
    ],
  },
  {
    company: L("Rest At 88 Co., Ltd.", "บริษัท เรสท์ แอท 88 จำกัด"),
    role: L("IT Supervisor", "IT Supervisor"),
    period: { from: "2014", to: "2019" },
    points: [
      L("Led the IT team, technology planning, operating/capital budgets and SLA-driven support operations.", "นำทีมไอที วางแผนเทคโนโลยี บริหารงบประมาณไอที และดูแลงานซัพพอร์ตตาม SLA"),
    ],
  },
  {
    company: L("Giant Blue System & Mainboard Service", "หจก.ไจแอนท์ บลู ซิสเต็ม / เมนบอร์ด เซอร์วิส"),
    role: L("MIS Technician", "MIS Technician / ช่างเทคนิคคอมพิวเตอร์และเครือข่าย"),
    period: { from: "2009", to: "2014" },
    points: [
      L("Maintained multi-branch office computer systems, hardware/mainboard repair and LAN/Wireless LAN networks.", "ดูแลระบบคอมพิวเตอร์และเครือข่าย LAN/Wireless LAN ทั้งในสำนักงานและหน้างานลูกค้า"),
    ],
  },
];

/** Degrees and certifications, newest first. The section is hidden on the website and in the documents when empty. */
export const education: Localized[] = [
  L("B.Sc. in Computer Science, Sukhothai Thammathirat Open University, 2022", "ปริญญาตรี วิทยาการคอมพิวเตอร์ มหาวิทยาลัยสุโขทัยธรรมาธิราช 2565"),
  L("Higher Vocational Certificate in Computer Techniques, Prachin Buri Technical College, 2009", "ปวส. เทคนิคคอมพิวเตอร์ วิทยาลัยเทคนิคปราจีนบุรี 2552"),
  L(
    "Certifications: CompTIA Security+ (2017), CompTIA A+ & Network+ via Cybrary (2017), Responsive Web & HTML/CSS via Thai MOOC (2019)",
    "ประกาศนียบัตร: CompTIA Security+ (2560), CompTIA A+ และ Network+ โดย Cybrary (2560), การพัฒนาเว็บและ HTML/CSS โดย Thai MOOC (2562)",
  ),
];

/**
 * Phone and street address go into the downloadable documents only; the website HTML shows a city-level location to
 * reduce automated scraping. Flip showOnWebsite to publish a channel on the contact page as well.
 */
export const contactChannels: ContactChannel[] = [
  {
    id: "email",
    label: L("Email", "อีเมล"),
    value: L("picthaisky00@gmail.com", "picthaisky00@gmail.com"),
    href: "mailto:picthaisky00@gmail.com",
    showOnWebsite: true,
    showInDocuments: true,
  },
  {
    id: "phone",
    label: L("Phone", "โทรศัพท์"),
    value: L("+66 99 179 5582", "099-179-5582"),
    href: "tel:+66991795582",
    showOnWebsite: false,
    showInDocuments: true,
  },
  {
    id: "line",
    label: L("LINE ID", "LINE ID"),
    value: L("picthaisky", "picthaisky"),
    showOnWebsite: true,
    showInDocuments: true,
  },
  {
    id: "linkedin",
    label: L("LinkedIn", "LinkedIn"),
    value: L("linkedin.com/in/supachai-nilcha-142902138", "linkedin.com/in/supachai-nilcha-142902138"),
    href: "https://www.linkedin.com/in/supachai-nilcha-142902138",
    showOnWebsite: true,
    showInDocuments: true,
  },
  {
    id: "github",
    label: L("GitHub", "GitHub"),
    value: L("github.com/picthaisky", "github.com/picthaisky"),
    href: "https://github.com/picthaisky",
    showOnWebsite: true,
    showInDocuments: true,
  },
  {
    id: "location",
    label: L("Location", "ที่ตั้ง"),
    value: L("Si Racha, Chonburi, Thailand · open to remote and on-site work", "ศรีราชา ชลบุรี · รับงานทั้งแบบ remote และ on-site"),
    showOnWebsite: true,
    showInDocuments: false,
  },
  {
    id: "address",
    label: L("Address", "ที่อยู่"),
    value: L(
      "392/39 Moo 10, Bang Phra, Si Racha, Chonburi 20110, Thailand · remote / Chonburi on-site",
      "392/39 หมู่ 10 ต.บางพระ อ.ศรีราชา จ.ชลบุรี 20110 · ทำงานระยะไกล / ชลบุรี",
    ),
    showOnWebsite: false,
    showInDocuments: true,
  },
];

export const websiteContactChannels = contactChannels.filter((c) => c.showOnWebsite);
export const documentContactChannels = contactChannels.filter((c) => c.showInDocuments);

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
