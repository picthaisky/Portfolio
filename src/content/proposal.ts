import type { Localized } from "./types";
import { L } from "@/lib/locale";

export interface EngagementModel {
  name: Localized;
  bestFor: Localized;
  includes: Localized;
  commercial: Localized;
}

/**
 * Capability proposal shared by the website and the generated Proposal document.
 * Commercial terms are intentionally [TODO]: pricing must come from the owner, not be invented.
 */
export const proposal = {
  title: L("Enterprise Software Architecture & Delivery", "บริการออกแบบสถาปัตยกรรมและพัฒนาระบบองค์กร"),
  subtitle: L(
    "Capability proposal — from business workflow to secure, tested, production-ready systems",
    "ข้อเสนอความสามารถ — จากกระบวนการธุรกิจ สู่ระบบที่ปลอดภัย ผ่านการทดสอบ และพร้อมใช้งานจริง",
  ),
  executiveSummary: [
    L(
      "I design and deliver enterprise systems end to end: business analysis, architecture, implementation, DevSecOps and operations. My recent work spans manufacturing execution, warehouse and export logistics, procurement, quality and risk management, HR performance, finance automation with AI, and multi-tenant SaaS.",
      "ผมออกแบบและส่งมอบระบบองค์กรครบวงจร ตั้งแต่วิเคราะห์ธุรกิจ ออกแบบสถาปัตยกรรม พัฒนา DevSecOps ไปจนถึงการดูแลระบบ งานล่าสุดครอบคลุมระบบบริหารการผลิต คลังสินค้าและการส่งออก การจัดซื้อ การบริหารคุณภาพและความเสี่ยง การประเมินผลงาน HR งานบัญชีอัตโนมัติด้วย AI และ SaaS แบบ multi-tenant",
    ),
    L(
      "Every system is delivered on the same proven baseline: Clean Architecture on .NET with React or Angular, automated tests at several levels, security scanning and quality gates in CI, immutable container images and approval-controlled releases. You receive working software plus the documentation, runbooks and pipeline needed to own it.",
      "ทุกระบบส่งมอบบนมาตรฐานเดียวกันที่พิสูจน์แล้ว: Clean Architecture บน .NET คู่กับ React หรือ Angular, automated test หลายระดับ, สแกนความปลอดภัยและ quality gate ใน CI, container image แบบ immutable และการ release ที่มีขั้นอนุมัติ คุณจะได้ทั้งซอฟต์แวร์ที่ใช้งานได้ เอกสาร runbook และ pipeline สำหรับดูแลต่อเอง",
    ),
  ],
  problemsWeSolve: [
    { title: L("Legacy systems", "ระบบเดิมที่ล้าสมัย"), body: L("Desktop or aging apps that block change — rewritten incrementally with parity tests so the business keeps running.", "โปรแกรม desktop หรือระบบเก่าที่เปลี่ยนแปลงยาก — เขียนใหม่ทีละส่วนพร้อม parity test เพื่อให้ธุรกิจเดินต่อได้") },
    { title: L("Spreadsheet & paper workflows", "งานบน spreadsheet และกระดาษ"), body: L("Approvals, audits, claims and evaluations moved into auditable, role-based workflows.", "การอนุมัติ การตรวจประเมิน เคลม และการประเมินผล ย้ายเข้าสู่ workflow ที่ตรวจสอบได้และควบคุมตามบทบาท") },
    { title: L("Disconnected systems", "ระบบที่ไม่เชื่อมกัน"), body: L("ERP/SAP, MES, payment and partner systems connected through contract-tested APIs and reliable messaging.", "เชื่อม ERP/SAP, MES, ระบบชำระเงิน และระบบคู่ค้า ผ่าน API ที่มี contract test และ messaging ที่เชื่อถือได้") },
    { title: L("Manual document entry", "การคีย์เอกสารด้วยมือ"), body: L("AI extraction of invoices, bookings and forms with human review before anything posts to the ledger.", "ใช้ AI อ่านใบแจ้งหนี้ ใบจอง และแบบฟอร์ม โดยมีคนตรวจทานก่อนบันทึกบัญชี") },
    { title: L("Unsafe releases", "การ release ที่เสี่ยง"), body: L("Repeatable pipelines with quality gates, vulnerability scanning, approvals and rollback.", "Pipeline ที่ทำซ้ำได้ พร้อม quality gate สแกนช่องโหว่ การอนุมัติ และ rollback") },
  ],
  services: [
    { title: L("Architecture consulting & review", "ที่ปรึกษาและทบทวนสถาปัตยกรรม"), body: L("Current-state assessment, target architecture, ADRs, security model and a prioritized roadmap.", "ประเมินสถานะปัจจุบัน ออกแบบสถาปัตยกรรมเป้าหมาย ADR โมเดลความปลอดภัย และ roadmap ตามลำดับความสำคัญ") },
    { title: L("Custom enterprise system development", "พัฒนาระบบองค์กรตามความต้องการ"), body: L("Web and PWA applications with APIs, integrations, reporting and real-time features, delivered in reviewed increments.", "เว็บแอปและ PWA พร้อม API การเชื่อมต่อ รายงาน และฟีเจอร์ real-time ส่งมอบเป็นส่วนย่อยที่ผ่านการ review") },
    { title: L("Legacy modernization", "ปรับปรุงระบบเดิมให้ทันสมัย"), body: L("Migration from WinForms, VB.NET or monolithic apps to a modern stack with data migration and cut-over planning.", "ย้ายจาก WinForms, VB.NET หรือแอป monolith ไปสู่ stack ใหม่ พร้อมการย้ายข้อมูลและแผน cut-over") },
    { title: L("SAP / ERP integration", "เชื่อมต่อ SAP / ERP"), body: L("RFC, OData and file-based integration with posting, reversal and reconciliation.", "เชื่อมต่อผ่าน RFC, OData และไฟล์ ครอบคลุมการโพสต์ การกลับรายการ และการกระทบยอด") },
    { title: L("AI-enabled automation", "ระบบอัตโนมัติด้วย AI"), body: L("Document intelligence, RAG assistants and agent workflows with guardrails, cost control and evaluation.", "Document intelligence ผู้ช่วย RAG และ agent workflow พร้อม guardrail การคุมต้นทุน และการประเมินผล") },
    { title: L("DevSecOps platform setup", "วางระบบ DevSecOps"), body: L("Jenkins or GitHub Actions, SonarQube, Trivy, Harbor, Portainer/Kubernetes and observability, with runbooks and SOPs.", "Jenkins หรือ GitHub Actions, SonarQube, Trivy, Harbor, Portainer/Kubernetes และ observability พร้อม runbook และ SOP") },
  ],
  qualityGates: [
    L("Pull-request review and conventional commits on every change", "ทุกการเปลี่ยนแปลงผ่าน pull-request review และใช้ conventional commit"),
    L("Unit, integration (real database), contract and architecture tests in CI", "Unit, integration (ฐานข้อมูลจริง), contract และ architecture test ใน CI"),
    L("SonarQube quality gate, dependency audit, Trivy image scan with SBOM, secret scanning", "SonarQube quality gate, dependency audit, Trivy สแกน image พร้อม SBOM และสแกน secret"),
    L("Same immutable image promoted from UAT to production after named approval", "ใช้ image เดียวกันแบบ immutable promote จาก UAT สู่ production หลังผู้มีอำนาจอนุมัติ"),
    L("Migration and rollback plan, health checks and post-deploy verification", "แผน migration และ rollback, health check และตรวจสอบหลัง deploy"),
  ],
  engagementModels: [
    {
      name: L("Architecture assessment", "ประเมินสถาปัตยกรรม"),
      bestFor: L("Deciding how to modernize or scale", "ตัดสินใจแนวทางปรับปรุงหรือขยายระบบ"),
      includes: L("Workshops, assessment report, target architecture, roadmap", "Workshop รายงานประเมิน สถาปัตยกรรมเป้าหมาย และ roadmap"),
      commercial: L("Subject to terms and conditions: fixed fee / duration", "เป็นไปตามเงื่อนไขและข้อตกลง: ค่าบริการเหมา / ระยะเวลา"),
    },
    {
      name: L("Fixed-scope project", "โครงการขอบเขตชัดเจน"),
      bestFor: L("Well-defined systems or modules", "ระบบหรือโมดูลที่กำหนดขอบเขตได้ชัด"),
      includes: L("Blueprint, build, UAT, go-live, warranty period", "พิมพ์เขียว พัฒนา UAT ขึ้นระบบจริง และระยะรับประกัน"),
      commercial: L("Subject to terms and conditions: milestone-based pricing", "เป็นไปตามเงื่อนไขและข้อตกลง: ราคาตาม milestone"),
    },
    {
      name: L("Dedicated architect / tech lead", "Architect / Tech lead ประจำทีม"),
      bestFor: L("Evolving products and in-house teams", "ผลิตภัณฑ์ที่พัฒนาต่อเนื่องและทีมภายใน"),
      includes: L("Architecture ownership, reviews, mentoring, delivery management", "ดูแลสถาปัตยกรรม review โค้ด พัฒนาทีม และบริหารการส่งมอบ"),
      commercial: L("Subject to terms and conditions: monthly / day rate", "เป็นไปตามเงื่อนไขและข้อตกลง: รายเดือน / รายวัน"),
    },
  ],
  governance: [
    L("Weekly progress review with a demo of working software", "ทบทวนความคืบหน้ารายสัปดาห์พร้อมสาธิตซอฟต์แวร์ที่ใช้งานได้"),
    L("Shared backlog, decision log (ADRs) and risk register", "Backlog ร่วม, decision log (ADR) และทะเบียนความเสี่ยง"),
    L("UAT sign-off by business owners before each production release", "เจ้าของงานธุรกิจตรวจรับบน UAT ก่อน release ขึ้น production ทุกครั้ง"),
    L("Source code, documentation and pipeline handed over to the client", "ส่งมอบซอร์สโค้ด เอกสาร และ pipeline ให้ลูกค้า"),
    L("Confidentiality: NDA respected; no client data used outside the engagement", "รักษาความลับตาม NDA และไม่นำข้อมูลลูกค้าไปใช้นอกงาน"),
  ],
  nextSteps: [
    L("Introductory call to understand goals and constraints", "พูดคุยเบื้องต้นเพื่อเข้าใจเป้าหมายและข้อจำกัด"),
    L("Discovery workshop and a short written scope", "Workshop ค้นหาความต้องการและสรุปขอบเขตงานเป็นลายลักษณ์อักษร"),
    L("Proposal with timeline, team and commercial terms", "ข้อเสนอพร้อมระยะเวลา ทีมงาน และเงื่อนไขเชิงพาณิชย์"),
    L("Kick-off: platform setup and first increment", "เริ่มงาน: ตั้งค่าแพลตฟอร์มและส่งมอบงานชิ้นแรก"),
  ],
};
