import type { Experience, Locale, Localized, SkillGroup } from "./types";
import { L } from "@/lib/locale";

/**
 * Personal data comes from the owner's public GitHub profile README. Anything GitHub cannot confirm is
 * marked [TODO] on purpose; `npm run check:release` fails while any remain.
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
  { name: L("Backend", "Backend"), items: ["C# / .NET 10", "ASP.NET Core", "EF Core", "SignalR", "MassTransit", "Python / FastAPI", "Go / Fiber", "REST / OpenAPI"] },
  { name: L("Frontend", "Frontend"), items: ["React 19", "Angular 21", "TypeScript", "TanStack Query", "Zustand", "Tailwind CSS", "PWA / IndexedDB", "React Native"] },
  { name: L("Data & integration", "ข้อมูลและการเชื่อมต่อ"), items: ["SQL Server", "PostgreSQL", "Redis", "ClickHouse", "dbt", "RabbitMQ", "Kafka", "SAP RFC / ABAP", "OPC UA", "MinIO / S3"] },
  { name: L("AI", "AI"), items: ["LLM document extraction", "RAG", "LangGraph agents", "OCR", "XGBoost / scikit-learn", "AI-assisted engineering workflows"] },
  { name: L("DevSecOps & operations", "DevSecOps และการปฏิบัติการ"), items: ["Docker", "Jenkins", "GitHub Actions", "SonarQube", "Trivy / SBOM", "Gitleaks", "Harbor", "Portainer", "Kubernetes", "Prometheus / Grafana / Loki", "OpenTelemetry", "Proxmox VE", "Linux / Windows Server"] },
  { name: L("Quality", "คุณภาพ"), items: ["xUnit", "Testcontainers", "Architecture tests", "Contract tests", "Vitest", "Playwright", "k6"] },
];

export const experience: Experience[] = [
  {
    company: L("Kings Pack Industrial", "Kings Pack Industrial"),
    role: L("Full-Stack Software Developer", "Full-Stack Software Developer"),
    period: "2023 – Present",
    points: [
      L("Design and deliver enterprise systems on .NET, React and Angular across manufacturing, supply chain, quality, HR and finance (see case studies).", "ออกแบบและส่งมอบระบบองค์กรบน .NET, React และ Angular ด้านการผลิต ซัพพลายเชน คุณภาพ HR และการเงิน (ดูกรณีศึกษา)"),
      L("Define the shared architecture, API-gateway/identity model and DevSecOps release pipeline used across teams.", "กำหนดสถาปัตยกรรมกลาง, โมเดล API gateway/identity และ DevSecOps release pipeline ที่หลายทีมใช้ร่วมกัน"),
      L("Design databases and APIs; review code, consult and mentor developers.", "ออกแบบฐานข้อมูลและ API, review โค้ด ให้คำปรึกษา และพัฒนานักพัฒนาในทีม"),
    ],
  },
  {
    company: L("SENIC (own business)", "SENIC (ธุรกิจของตัวเอง)"),
    role: L("Founder & SaaS Architect", "ผู้ก่อตั้งและ SaaS Architect"),
    period: "2025 – Present",
    points: [
      L("Build multi-tenant SaaS products — billing/e-Tax, POS and a shared tenants & subscription control plane.", "พัฒนาผลิตภัณฑ์ SaaS แบบ multi-tenant ได้แก่ ระบบออกเอกสาร/e-Tax, POS และ control plane กลางสำหรับ tenant และ subscription"),
    ],
  },
  {
    company: L("VPRO DEV Co., Ltd.", "บริษัท วีโปร เดฟ จำกัด (VPRO DEV)"),
    role: L("Software Developer", "Software Developer"),
    period: "2022 – 2023",
    points: [
      L("Designed, developed and tested enterprise web applications and APIs from system analyst specifications using C# / ASP.NET 6, Java / Spring Boot, Python / Django, React and Docker.", "ออกแบบ พัฒนา และทดสอบเว็บแอปพลิเคชันและ API ตามสเปกของ SA และลูกค้า ด้วย C# / ASP.NET 6, Java / Spring Boot, Python / Django, React และ Docker"),
      L("Worked across SQL Server, MySQL, Oracle and MongoDB databases.", "พัฒนาระบบร่วมกับฐานข้อมูล SQL Server, MySQL, Oracle และ MongoDB"),
    ],
  },
  {
    company: L("Sriracha Cancer Alliance Hospital", "โรงพยาบาลมะเร็งศรีราชา (Sriracha Cancer Alliance Hospital)"),
    role: L("IT System Administrator", "IT System Administrator"),
    period: "2019 – 2022",
    points: [
      L("Designed and managed the hospital's IT infrastructure, LAN/WAN, databases and security compliance.", "ออกแบบและดูแลโครงสร้างพื้นฐานไอทีของโรงพยาบาล ระบบเครือข่าย LAN/WAN ฐานข้อมูล และความปลอดภัย"),
      L("Led virtualization (Proxmox) and disaster-recovery / business-continuity planning.", "นำการวางระบบ virtualization (Proxmox) และแผน disaster recovery / ความต่อเนื่องทางธุรกิจ"),
    ],
  },
  {
    company: L("Rest At 88 Co., Ltd.", "บริษัท เรสท์ แอท 88 จำกัด"),
    role: L("IT Supervisor", "IT Supervisor"),
    period: "2014 – 2019",
    points: [
      L("Led the IT team, technology planning, operating/capital budgets and SLA-driven support operations.", "นำทีมไอที วางแผนเทคโนโลยี บริหารงบประมาณไอที และดูแลงานซัพพอร์ตตาม SLA"),
    ],
  },
  {
    company: L("Giant Blue System & Mainboard Service", "หจก.ไจแอนท์ บลู ซิสเต็ม / เมนบอร์ด เซอร์วิส"),
    role: L("MIS Technician", "MIS Technician / ช่างเทคนิคคอมพิวเตอร์และเครือข่าย"),
    period: "2009 – 2014",
    points: [
      L("Maintained multi-branch office computer systems, hardware/mainboard repair and LAN/Wireless LAN networks.", "ดูแลระบบคอมพิวเตอร์และเครือข่าย LAN/Wireless LAN ทั้งในสำนักงานและหน้างานลูกค้า"),
    ],
  },
];

export const education: Localized[] = [
  L("B.Sc. in Computer Science, Sukhothai Thammathirat Open University, 2022", "ปริญญาตรี วิทยาการคอมพิวเตอร์ มหาวิทยาลัยสุโขทัยธรรมาธิราช 2565"),
  L("Higher Vocational Certificate in Computer Techniques, Prachin Buri Technical College, 2009", "ปวส. เทคนิคคอมพิวเตอร์ วิทยาลัยเทคนิคปราจีนบุรี 2552"),
  L("Certifications: CompTIA Security+ (2017), CompTIA A+ & Network+ via Cybrary (2017), Responsive Web & HTML/CSS via Thai MOOC (2019)", "ประกาศนียบัตร: CompTIA Security+ (2560), CompTIA A+ และ Network+ โดย Cybrary (2560), การพัฒนาเว็บและ HTML/CSS โดย Thai MOOC (2562)"),
];

export const contactChannels: { id: string; label: Localized; value: string | Localized; href?: string }[] = [
  { id: "email", label: L("Email", "อีเมล"), value: "picthaisky00@gmail.com", href: "mailto:picthaisky00@gmail.com" },
  { id: "phone", label: L("Phone", "โทรศัพท์"), value: "099-179-5582", href: "tel:+66991795582" },
  { id: "line", label: L("LINE ID", "LINE ID"), value: "picthaisky" },
  { id: "linkedin", label: L("LinkedIn", "LinkedIn"), value: "linkedin.com/in/supachai-nilcha-142902138", href: "https://www.linkedin.com/in/supachai-nilcha-142902138" },
  { id: "github", label: L("GitHub", "GitHub"), value: "github.com/picthaisky", href: "https://github.com/picthaisky" },
  {
    id: "location",
    label: L("Address", "ที่อยู่"),
    value: L(
      "392/39 Moo 10, Bang Phra, Si Racha, Chonburi 20110, Thailand · remote / Chonburi on-site",
      "392/39 หมู่ 10 ต.บางพระ อ.ศรีราชา จ.ชลบุรี 20110 · ทำงานระยะไกล / ชลบุรี",
    ),
  },
];

export const documentFiles: Record<"cv" | "resume" | "proposal", Record<Locale, string>> = {
  cv: { en: "/downloads/CV-EN.pdf", th: "/downloads/CV-TH.pdf" },
  resume: { en: "/downloads/Resume-EN.pdf", th: "/downloads/Resume-TH.pdf" },
  proposal: { en: "/downloads/Proposal-EN.pdf", th: "/downloads/Proposal-TH.pdf" },
};
