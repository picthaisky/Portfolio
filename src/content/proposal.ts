import type { Localized } from "./types";
import { L } from "@/lib/locale";

export interface EngagementModel {
  name: Localized;
  bestFor: Localized;
  includes: Localized;
  /** Pricing basis, not an amount. */
  commercial: Localized;
}

export interface DeliveryPhase {
  name: Localized;
  outcome: Localized;
}

/**
 * Capability proposal shared by the website and the generated Proposal document.
 * Commercial terms state the pricing basis only. Amounts are quoted per engagement after discovery, so no figure is
 * published here.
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
      commercial: L("Fixed fee and duration, agreed after a short scoping call; subject to terms and conditions", "ค่าบริการเหมาและระยะเวลา ตกลงหลังคุยกำหนดขอบเขต เป็นไปตามเงื่อนไขและข้อตกลง"),
    },
    {
      name: L("Fixed-scope project", "โครงการขอบเขตชัดเจน"),
      bestFor: L("Well-defined systems or modules", "ระบบหรือโมดูลที่กำหนดขอบเขตได้ชัด"),
      includes: L("Blueprint, build, UAT, go-live, warranty period", "พิมพ์เขียว พัฒนา UAT ขึ้นระบบจริง และระยะรับประกัน"),
      commercial: L("Milestone-based price quoted per scope after discovery; subject to terms and conditions", "ราคาตาม milestone เสนอตามขอบเขตหลัง discovery เป็นไปตามเงื่อนไขและข้อตกลง"),
    },
    {
      name: L("Dedicated architect / tech lead", "Architect / Tech lead ประจำทีม"),
      bestFor: L("Evolving products and in-house teams", "ผลิตภัณฑ์ที่พัฒนาต่อเนื่องและทีมภายใน"),
      includes: L("Architecture ownership, reviews, mentoring, delivery management", "ดูแลสถาปัตยกรรม review โค้ด พัฒนาทีม และบริหารการส่งมอบ"),
      commercial: L("Monthly or day rate, quoted per engagement; subject to terms and conditions", "รายเดือนหรือรายวัน เสนอราคาตามแต่ละงาน เป็นไปตามเงื่อนไขและข้อตกลง"),
    },
  ],
  deliveryPhases: [
    { name: L("Discovery", "ค้นหาความต้องการ"), outcome: L("Goals, constraints, current-state review and a written scope", "เป้าหมาย ข้อจำกัด ทบทวนระบบปัจจุบัน และขอบเขตงานเป็นลายลักษณ์อักษร") },
    { name: L("Blueprint", "พิมพ์เขียว"), outcome: L("Target architecture, ADRs, backlog, risks and release plan", "สถาปัตยกรรมเป้าหมาย ADR backlog ความเสี่ยง และแผน release") },
    { name: L("Build in increments", "พัฒนาเป็นรอบ"), outcome: L("Working software demonstrated every week, behind CI quality gates", "สาธิตซอฟต์แวร์ที่ใช้งานได้ทุกสัปดาห์ ผ่าน quality gate ใน CI") },
    { name: L("UAT & go-live", "UAT และขึ้นระบบจริง"), outcome: L("Business sign-off, data migration, cut-over and rollback plan", "ตรวจรับโดยฝ่ายธุรกิจ ย้ายข้อมูล cut-over และแผน rollback") },
    { name: L("Handover & warranty", "ส่งมอบและรับประกัน"), outcome: L("Source, documentation, runbooks and pipeline handed over; defects fixed during warranty", "ส่งมอบซอร์สโค้ด เอกสาร runbook และ pipeline พร้อมแก้ไขข้อบกพร่องในระยะรับประกัน") },
  ] satisfies DeliveryPhase[],
  assumptions: [
    L("Timeline and price are confirmed in writing after discovery, against an agreed scope", "ระยะเวลาและราคายืนยันเป็นลายลักษณ์อักษรหลัง discovery ตามขอบเขตที่ตกลงร่วมกัน"),
    L("The client names a product owner who can make decisions and attend weekly reviews", "ลูกค้ากำหนดผู้รับผิดชอบที่ตัดสินใจได้และเข้าร่วมทบทวนงานรายสัปดาห์"),
    L("Access to systems, test data and integration partners is provided on time", "ลูกค้าจัดเตรียมสิทธิ์เข้าระบบ ข้อมูลทดสอบ และการประสานคู่ค้าที่ต้องเชื่อมต่อตามกำหนด"),
    L("Changes to scope go through a change request with impact on time and cost", "การเปลี่ยนขอบเขตงานผ่าน change request พร้อมประเมินผลกระทบต่อเวลาและค่าใช้จ่าย"),
  ],
  exclusions: [
    L("Hardware, software licences and cloud or hosting fees, unless agreed", "ฮาร์ดแวร์ ค่าลิขสิทธิ์ซอฟต์แวร์ และค่า cloud หรือ hosting เว้นแต่ตกลงไว้"),
    L("Third-party vendor work, such as SAP configuration on the vendor side", "งานของผู้ขายรายอื่น เช่น การตั้งค่า SAP ฝั่งผู้ให้บริการ"),
    L("24/7 operations support after the warranty period, unless contracted separately", "การดูแลระบบตลอด 24 ชั่วโมงหลังระยะรับประกัน เว้นแต่ทำสัญญาแยก"),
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
