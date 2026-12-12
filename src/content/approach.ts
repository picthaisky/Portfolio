import type { Localized } from "./types";

interface Item {
  title: Localized;
  body: Localized;
}

interface Layer {
  name: Localized;
  description: Localized;
  tech: string[];
}

/** Principles distilled from recurring patterns across the analyzed repositories. */
export const principles: Item[] = [
  {
    title: { en: "Clean, modular boundaries", th: "ขอบเขตโมดูลชัดเจน (Clean Architecture)" },
    body: {
      en: "Domain, application, infrastructure and API layers with dependencies pointing inward; modular monoliths first, services only where scale or ownership demands it. Architecture tests keep the rules enforced.",
      th: "แยกชั้น Domain, Application, Infrastructure และ API โดย dependency ชี้เข้าหาแกนกลาง เริ่มจาก modular monolith และแยก service เมื่อจำเป็นจริง พร้อม architecture test บังคับกฎ",
    },
  },
  {
    title: { en: "Contract-first integration", th: "เชื่อมต่อระบบแบบ Contract-first" },
    body: {
      en: "Versioned OpenAPI contracts, an API gateway in front of many services, and transactional outbox / idempotent consumers for reliable cross-system events (SAP, ERP, payment, IoT).",
      th: "กำหนด OpenAPI contract แบบมีเวอร์ชัน ใช้ API gateway รวมบริการ และใช้ transactional outbox / idempotent consumer เพื่อให้การส่งเหตุการณ์ข้ามระบบ (SAP, ERP, payment, IoT) เชื่อถือได้",
    },
  },
  {
    title: { en: "Security by design", th: "ความปลอดภัยตั้งแต่การออกแบบ" },
    body: {
      en: "Central identity with JWT/MFA, capability- or permission-based authorization, envelope-encrypted secrets, PII redaction in telemetry, and secret/vulnerability scanning in every pipeline.",
      th: "ยืนยันตัวตนส่วนกลางด้วย JWT/MFA, สิทธิ์แบบ capability/permission, เข้ารหัส secret แบบ envelope, ปิดบัง PII ใน telemetry และสแกน secret/ช่องโหว่ในทุก pipeline",
    },
  },
  {
    title: { en: "Tests as a delivery gate", th: "ใช้ Test เป็นด่านก่อนส่งมอบ" },
    body: {
      en: "Unit, integration (real databases via Testcontainers), contract, architecture and end-to-end tests run in CI; no release without a green pipeline.",
      th: "Unit, integration (ฐานข้อมูลจริงผ่าน Testcontainers), contract, architecture และ end-to-end test รันใน CI ทุกครั้ง ไม่ปล่อย release หาก pipeline ไม่ผ่าน",
    },
  },
  {
    title: { en: "Observable in production", th: "มองเห็นระบบได้ใน Production" },
    body: {
      en: "Structured logs, OpenTelemetry traces and Prometheus/Grafana/Loki dashboards so issues are diagnosed from data, not guesses.",
      th: "Structured log, OpenTelemetry trace และแดชบอร์ด Prometheus/Grafana/Loki เพื่อวิเคราะห์ปัญหาจากข้อมูลจริง",
    },
  },
  {
    title: { en: "Operable and recoverable", th: "ดูแลง่ายและกู้คืนได้" },
    body: {
      en: "Containerized, build-once/promote-by-digest releases, documented runbooks and ADRs, backups and recovery planned up front — shaped by years of running infrastructure.",
      th: "ใช้ container ปล่อย release แบบ build ครั้งเดียวแล้ว promote ตาม digest มี runbook และ ADR วางแผน backup/recovery ตั้งแต่ต้น จากประสบการณ์ดูแลโครงสร้างพื้นฐานหลายปี",
    },
  },
];

export const referenceLayers: Layer[] = [
  {
    name: { en: "Experience", th: "ส่วนติดต่อผู้ใช้" },
    description: {
      en: "Responsive web apps and offline-first PWAs with real-time updates, role-aware navigation and Thai/English UI.",
      th: "เว็บแอปแบบ responsive และ PWA ที่ทำงานออฟไลน์ได้ อัปเดตแบบ real-time เมนูตามสิทธิ์ และรองรับไทย/อังกฤษ",
    },
    tech: ["React 19", "Angular 21", "TypeScript", "Tailwind CSS", "PWA / IndexedDB", "SignalR"],
  },
  {
    name: { en: "Edge & identity", th: "Gateway และการยืนยันตัวตน" },
    description: {
      en: "Single entry point that routes, rate-limits and authenticates requests across many backend services.",
      th: "จุดเข้าเดียวที่ทำ routing, rate limit และยืนยันตัวตนให้บริการ backend จำนวนมาก",
    },
    tech: ["YARP API Gateway", "Traefik / Nginx", "JWT / MFA", "LDAP / AD"],
  },
  {
    name: { en: "Application services", th: "บริการทางธุรกิจ" },
    description: {
      en: "Clean Architecture services with CQRS handlers, validation, domain events and background jobs.",
      th: "บริการตามแนว Clean Architecture ด้วย CQRS handler, validation, domain event และงานเบื้องหลัง",
    },
    tech: [".NET 10 / ASP.NET Core", "MediatR / CQRS", "FluentValidation", "EF Core", "Hangfire / hosted services", "Python FastAPI", "Go"],
  },
  {
    name: { en: "Integration & messaging", th: "การเชื่อมต่อและ Messaging" },
    description: {
      en: "Reliable exchange with ERP, SAP, payment and shop-floor systems via outbox, queues and contract-tested APIs.",
      th: "แลกเปลี่ยนข้อมูลกับ ERP, SAP, ระบบชำระเงิน และเครื่องจักรอย่างเชื่อถือได้ผ่าน outbox, queue และ API ที่มี contract test",
    },
    tech: ["SAP RFC / OData", "RabbitMQ", "Kafka", "OPC UA", "Webhooks", "Omise / PromptPay"],
  },
  {
    name: { en: "Data & analytics", th: "ข้อมูลและการวิเคราะห์" },
    description: {
      en: "Transactional stores plus a lakehouse with medallion layers, dbt models and BI for reporting.",
      th: "ฐานข้อมูลธุรกรรม และ lakehouse แบบ medallion พร้อม dbt model และ BI สำหรับรายงาน",
    },
    tech: ["SQL Server", "PostgreSQL", "Redis", "ClickHouse", "dbt", "Superset", "MinIO / S3"],
  },
  {
    name: { en: "AI services", th: "บริการ AI" },
    description: {
      en: "Retrieval-augmented assistants, agentic workflows and document extraction wired into business processes.",
      th: "ผู้ช่วย AI แบบ RAG, agentic workflow และการดึงข้อมูลจากเอกสาร ที่ผูกกับกระบวนการธุรกิจ",
    },
    tech: ["LLM APIs", "RAG / vector search", "LangGraph", "OCR / document AI"],
  },
  {
    name: { en: "Platform & delivery", th: "แพลตฟอร์มและการส่งมอบ" },
    description: {
      en: "DevSecOps pipeline from commit to production with quality gates, image signing/scanning, GitOps deploys and full observability.",
      th: "DevSecOps pipeline ตั้งแต่ commit ถึง production มี quality gate สแกน image, deploy แบบ GitOps และ observability ครบถ้วน",
    },
    tech: ["Docker", "Jenkins", "GitHub Actions", "SonarQube", "Trivy / Gitleaks", "Harbor", "Portainer", "Kubernetes", "Prometheus / Grafana / Loki", "OpenTelemetry"],
  },
];

export const deliveryProcess: Item[] = [
  {
    title: { en: "Discover & blueprint", th: "ศึกษาและวางพิมพ์เขียว" },
    body: {
      en: "Map business workflows, write module specs, data model and integration contracts; record key decisions as ADRs; validate UX with a clickable prototype.",
      th: "ทำความเข้าใจกระบวนการธุรกิจ เขียน spec รายโมดูล data model และ integration contract บันทึกการตัดสินใจเป็น ADR และทดสอบ UX ด้วย prototype",
    },
  },
  {
    title: { en: "Architect & set up the platform", th: "ออกแบบสถาปัตยกรรมและเตรียมแพลตฟอร์ม" },
    body: {
      en: "Define module boundaries, security model and environments; stand up CI/CD, quality gates and observability before feature work begins.",
      th: "กำหนดขอบเขตโมดูล โมเดลความปลอดภัย และ environment ตั้ง CI/CD, quality gate และ observability ก่อนเริ่มพัฒนาฟีเจอร์",
    },
  },
  {
    title: { en: "Build in small, reviewed increments", th: "พัฒนาเป็นส่วนเล็ก ผ่านการ review" },
    body: {
      en: "Short iterations, pull-request reviews and automated tests on every change; AI coding agents accelerate delivery under human review and the same gates.",
      th: "รอบพัฒนาสั้น ผ่าน pull-request review และ automated test ทุกการเปลี่ยนแปลง ใช้ AI coding agent เร่งงานภายใต้การ review ของคนและด่านคุณภาพเดียวกัน",
    },
  },
  {
    title: { en: "Verify on UAT", th: "ทดสอบบน UAT" },
    body: {
      en: "Deploy the same image to UAT, run end-to-end and load tests, and sign off with business users.",
      th: "Deploy image เดียวกันขึ้น UAT รัน end-to-end และ load test แล้วให้ผู้ใช้ธุรกิจตรวจรับ",
    },
  },
  {
    title: { en: "Release with control", th: "ปล่อยระบบอย่างมีการควบคุม" },
    body: {
      en: "Approval-gated promotion to production, migration and rollback plans, runbooks and cut-over support.",
      th: "Promote ขึ้น production ผ่านการอนุมัติ มีแผน migration และ rollback, runbook และสนับสนุนช่วง cut-over",
    },
  },
  {
    title: { en: "Operate & improve", th: "ดูแลและพัฒนาต่อเนื่อง" },
    body: {
      en: "Monitor with dashboards and alerts, handle incidents with post-mortems, and evolve the system from measured usage.",
      th: "ติดตามด้วยแดชบอร์ดและ alert จัดการ incident พร้อม post-mortem และพัฒนาระบบต่อจากข้อมูลการใช้งานจริง",
    },
  },
];
