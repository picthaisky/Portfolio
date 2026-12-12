import type { Domain, DomainId } from "./types";

export const domains: Domain[] = [
  {
    id: "manufacturing",
    name: { en: "Manufacturing & MES", th: "การผลิตและ MES" },
    description: {
      en: "MRP/ERP, production monitoring, machine telemetry (OPC) and plant dashboards.",
      th: "MRP/ERP, ติดตามการผลิต, ข้อมูลเครื่องจักร (OPC) และแดชบอร์ดโรงงาน",
    },
  },
  {
    id: "supply-chain",
    name: { en: "Supply Chain & Commerce", th: "ซัพพลายเชนและการค้า" },
    description: {
      en: "Warehouse control, shipping, procurement and import control towers, sales distribution.",
      th: "ควบคุมคลังสินค้า, การขนส่ง, control tower จัดซื้อและนำเข้า, ระบบขายและกระจายสินค้า",
    },
  },
  {
    id: "governance",
    name: { en: "Quality, Risk & Compliance", th: "คุณภาพ ความเสี่ยง และการกำกับ" },
    description: {
      en: "Audit & CAPA, enterprise risk, document control, complaints, safety inspections, approvals.",
      th: "Audit & CAPA, บริหารความเสี่ยง, ควบคุมเอกสาร, ข้อร้องเรียน, ตรวจความปลอดภัย, อนุมัติเอกสาร",
    },
  },
  {
    id: "people",
    name: { en: "People, KPI & Administration", th: "บุคคล KPI และงานบริหาร" },
    description: {
      en: "Administrative suites, performance evaluation, KPI, PMO and team-lead tooling.",
      th: "ระบบงานบริหาร, ประเมินผลงาน, KPI, PMO และเครื่องมือหัวหน้าทีม",
    },
  },
  {
    id: "back-office",
    name: { en: "Back-office Services", th: "ระบบสนับสนุนองค์กร" },
    description: {
      en: "HR, recruitment, payroll, petty cash, CAPEX, helpdesk and booking systems.",
      th: "HR, สรรหาบุคลากร, เงินเดือน, เงินสดย่อย, CAPEX, helpdesk และระบบจอง",
    },
  },
  {
    id: "integration",
    name: { en: "Integration & Shared Services", th: "การเชื่อมต่อระบบและบริการกลาง" },
    description: {
      en: "SAP/ERP integration APIs, file, PDF and mail services, data dictionaries, API gateway.",
      th: "API เชื่อมต่อ SAP/ERP, บริการไฟล์ PDF และอีเมล, data dictionary, API gateway",
    },
  },
  {
    id: "ai",
    name: { en: "AI & Intelligent Automation", th: "AI และระบบอัตโนมัติอัจฉริยะ" },
    description: {
      en: "Enterprise chatbots, RAG, meeting copilots, agentic workflows and document AI.",
      th: "Chatbot องค์กร, RAG, meeting copilot, agentic workflow และ AI อ่านเอกสาร",
    },
  },
  {
    id: "platform",
    name: { en: "Platform, DevOps & Data", th: "แพลตฟอร์ม DevOps และข้อมูล" },
    description: {
      en: "CI/CD, secret management, messaging, search and data lakehouse infrastructure.",
      th: "CI/CD, จัดการ secret, messaging, search และโครงสร้าง data lakehouse",
    },
  },
  {
    id: "saas",
    name: { en: "SaaS Products", th: "ผลิตภัณฑ์ SaaS" },
    description: {
      en: "Multi-tenant products built and operated under my own brand.",
      th: "ผลิตภัณฑ์ multi-tenant ที่พัฒนาและดูแลภายใต้แบรนด์ของตัวเอง",
    },
  },
];

export function domainById(id: DomainId): Domain {
  const domain = domains.find((d) => d.id === id);
  if (!domain) throw new Error(`Unknown domain "${id}"`);
  return domain;
}
