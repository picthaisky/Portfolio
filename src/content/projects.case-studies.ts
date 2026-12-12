import type { CaseStudyProject } from "./types";
import { L } from "@/lib/locale";

/**
 * Flagship case studies. Facts (counts, stacks, patterns) come from the repository analysis;
 * client names, internal system names, people and data are intentionally omitted.
 */
const MFG = L("Plastic-packaging manufacturer, Thailand", "ผู้ผลิตบรรจุภัณฑ์พลาสติก ประเทศไทย");
const LEAD_TEAM = (n: number) =>
  L(`Solution architect & tech lead · team of ~${n}`, `Solution architect และ tech lead · ทีม ~${n} คน`);

export const caseStudies: CaseStudyProject[] = [
  {
    slug: "enterprise-back-office-portal",
    tier: 1,
    domain: "people",
    title: L("Enterprise Back-office Portal", "Enterprise Back-office Portal ระบบงานสนับสนุนองค์กรแบบรวมศูนย์"),
    context: MFG,
    period: { from: "2024-09", to: "present" },
    role: LEAD_TEAM(8),
    summary: L(
      "One Angular shell with a single login, permission model and notification stream over ~23 business modules and ~23 backend services.",
      "Angular shell เดียว ใช้ login, permission และ notification ร่วมกัน ครอบคลุม ~23 โมดูลธุรกิจ และ ~23 บริการ backend",
    ),
    problem: L(
      "Back-office work — claims, HR documents, petty cash, approvals, KPI, contracts, artwork and more — lived in separate systems with separate logins, approvals and notifications.",
      "งานสนับสนุน เช่น เคลม เอกสาร HR เงินสดย่อย การอนุมัติ KPI สัญญา และ artwork กระจายอยู่หลายระบบ แต่ละระบบมี login การอนุมัติ และการแจ้งเตือนแยกกัน",
    ),
    solution: L(
      "A modular Angular SPA that lazy-loads each business module behind one identity (JWT + MFA), one permission payload driving menus and guards, a unified approval inbox, real-time notifications and an offline-capable PWA — all fronted by a YARP API gateway.",
      "Angular SPA แบบโมดูลที่โหลดแต่ละโมดูลเมื่อใช้งาน ใช้ identity เดียว (JWT + MFA), permission ชุดเดียวควบคุมเมนูและ route, กล่องอนุมัติรวม, การแจ้งเตือนแบบ real-time และ PWA ที่ทำงานออฟไลน์ได้ ทั้งหมดผ่าน YARP API gateway",
    ),
    architecture: {
      style: L(
        "Micro-frontend-style modular SPA over microservices behind a YARP gateway",
        "Modular SPA แนว micro-frontend บน microservices ผ่าน YARP gateway",
      ),
      points: [
        L(
          "Central identity service issues JWTs with MFA (TOTP, email OTP, recovery codes); a permission payload drives menus, route guards and in-page directives.",
          "บริการ identity กลางออก JWT พร้อม MFA (TOTP, Email OTP, recovery code) และ permission payload ควบคุมเมนู route guard และ directive ในหน้า",
        ),
        L(
          "Unified approval contract across 11 modules with a canonical status vocabulary.",
          "สัญญาการอนุมัติกลางที่ใช้ร่วมกัน 11 โมดูล พร้อมชุดสถานะมาตรฐาน",
        ),
        L(
          "Five SignalR hubs, a WebSocket chat service and Web Push, merged through facade streams.",
          "SignalR 5 hub, บริการแชต WebSocket และ Web Push รวมผ่าน facade stream",
        ),
        L(
          "Offline-first PWA with IndexedDB draft, sync and upload queues; async report jobs with SignalR push and polling fallback.",
          "PWA แบบ offline-first พร้อมคิว draft/sync/upload บน IndexedDB และงานออกรายงานแบบ async ที่ push ผ่าน SignalR และ fallback เป็น polling",
        ),
      ],
    },
    engineering: [
      L("865 spec files with blocking CI test gates (MFA, core claim suite) plus Playwright E2E.", "865 spec file พร้อม test gate ที่บล็อก CI (MFA, ชุด claim หลัก) และ Playwright E2E"),
      L(
        "Jenkins release: dependency and source scans, SonarQube gate, Trivy image scan with SBOM, immutable images in Harbor.",
        "Jenkins release: สแกน dependency และ source, SonarQube gate, Trivy สแกน image พร้อม SBOM และ image แบบ immutable ใน Harbor",
      ),
      L("Automatic UAT deploy; production deploy via Portainer after a chat-ops approval by the team lead.", "Deploy UAT อัตโนมัติ ส่วน production ผ่าน Portainer หลังหัวหน้าทีมอนุมัติผ่าน chat-ops"),
    ],
    management: [
      L("3,486 commits over 2+ years; ~930 merged pull requests from a multi-developer team.", "3,486 commit ในกว่า 2 ปี มี pull request ที่ merge ~930 รายการจากทีมนักพัฒนาหลายคน"),
      L("Versioned releases, change log and a documented module catalogue with known gaps.", "ออก release แบบมีเวอร์ชัน มี change log และแคตตาล็อกโมดูลที่ระบุ gap ชัดเจน"),
      L(
        "AI-agent role definitions (architect, developer, reviewer, security, UX) and 34 module-specific skills to scale delivery.",
        "กำหนดบทบาท AI agent (architect, developer, reviewer, security, UX) และ 34 skill เฉพาะโมดูลเพื่อเร่งการส่งมอบ",
      ),
    ],
    highlights: [
      L("~23 modules, ~937 components behind one login", "~23 โมดูล ~937 component ภายใต้ login เดียว"),
      L("Production MFA with code-driven error handling", "MFA ระดับ production พร้อมจัดการ error ด้วย code"),
      L("Unified approvals across 11 modules", "ระบบอนุมัติรวม 11 โมดูล"),
      L("Approval-gated DevSecOps release pipeline", "DevSecOps pipeline ที่มีขั้นอนุมัติก่อน production"),
    ],
    stack: ["Angular 21", "TypeScript", "RxJS", "SignalR", "PWA", "YARP", ".NET 9/10", "Go", "Jenkins", "SonarQube", "Trivy", "Harbor", "Portainer"],
  },
  {
    slug: "manufacturing-execution-system",
    tier: 1,
    domain: "manufacturing",
    title: L("Manufacturing Execution & Scheduling System (MES)", "ระบบบริหารการผลิตและวางแผนการผลิต (MES)"),
    context: MFG,
    period: { from: "2026-04", to: "present" },
    role: LEAD_TEAM(6),
    summary: L(
      "Full rewrite of a legacy VB.NET WinForms MES into .NET 10 Clean Architecture + React 19, sitting between SAP and the shop floor.",
      "เขียนใหม่ทั้งระบบ MES เดิมที่เป็น VB.NET WinForms เป็น .NET 10 Clean Architecture + React 19 เชื่อม SAP กับหน้างานผลิต",
    ),
    problem: L(
      "Machine-level planning, capacity, actual output and waste were tracked in an aging desktop application, and shop-floor transactions had to reach SAP reliably.",
      "การวางแผนระดับเครื่องจักร กำลังการผลิต ผลผลิตจริง และของเสีย อยู่ในโปรแกรม desktop รุ่นเก่า และต้องส่งธุรกรรมหน้างานเข้า SAP ได้อย่างเชื่อถือได้",
    ),
    solution: L(
      "A web MES with Gantt-based production planning, capacity and budget management, waste analytics, sales/finance reports and shop-floor material documents posted to SAP — ~377 API endpoints and ~105 UI routes across 23 feature areas, in Thai and English.",
      "MES บนเว็บ มีการวางแผนการผลิตด้วย Gantt, บริหารกำลังการผลิตและงบประมาณ, วิเคราะห์ของเสีย, รายงานขาย/การเงิน และโพสต์เอกสารวัตถุดิบหน้างานเข้า SAP รวม ~377 API endpoint และ ~105 หน้าจอใน 23 กลุ่มฟีเจอร์ รองรับไทย/อังกฤษ",
    ),
    architecture: {
      style: L("Clean Architecture modular monolith with CQRS (MediatR)", "Clean Architecture แบบ modular monolith ด้วย CQRS (MediatR)"),
      points: [
        L("Domain → Application → Infrastructure → API layering enforced by architecture tests.", "แบ่งชั้น Domain → Application → Infrastructure → API และบังคับด้วย architecture test"),
        L("SAP posting through a SOAP gateway wrapped in Polly retry and circuit breaker.", "โพสต์เข้า SAP ผ่าน SOAP gateway ที่ครอบด้วย Polly retry และ circuit breaker"),
        L("Reads SAP data from the data warehouse, with summary tables precomputed by background workers.", "อ่านข้อมูล SAP จาก data warehouse และคำนวณตารางสรุปล่วงหน้าด้วย background worker"),
        L("Two-level HybridCache (memory + Redis) and per-menu authorization on every endpoint.", "HybridCache 2 ระดับ (memory + Redis) และตรวจสิทธิ์รายเมนูทุก endpoint"),
      ],
    },
    engineering: [
      L("~570 test files: domain, application, API, integration and contract tests plus Vitest UI tests.", "~570 test file ครอบคลุม domain, application, API, integration, contract test และ Vitest ฝั่ง UI"),
      L("Architecture tests guarantee every controller is authorized and ban raw SQL outside an allow-list.", "Architecture test รับประกันว่าทุก controller มีการตรวจสิทธิ์ และห้าม raw SQL นอก allow-list"),
      L("Jenkins with SonarQube, Trivy, Gitleaks and npm audit; Harbor images deployed by Portainer.", "Jenkins พร้อม SonarQube, Trivy, Gitleaks และ npm audit แล้ว deploy image จาก Harbor ผ่าน Portainer"),
      L("110+ EF Core migrations shipped as migration bundles.", "EF Core migration 110+ รายการ ส่งมอบเป็น migration bundle"),
    ],
    management: [
      L("1,025 commits in 8 months; 218 pull-request merges.", "1,025 commit ใน 8 เดือน และ merge pull request 218 ครั้ง"),
      L("CODEOWNERS and a PR template that requires pasted quality-gate evidence.", "ใช้ CODEOWNERS และ PR template ที่ต้องแนบหลักฐานผ่าน quality gate"),
      L("Semantic versioning, changelog, 6 ADRs, runbooks and 20+ design documents.", "Semantic versioning, changelog, ADR 6 ฉบับ, runbook และเอกสารออกแบบ 20+ ฉบับ"),
    ],
    highlights: [
      L("Legacy WinForms → .NET 10 + React 19", "ย้ายจาก WinForms เดิม → .NET 10 + React 19"),
      L("~377 endpoints, ~570 test files", "~377 endpoint, ~570 test file"),
      L("Resilient SAP integration", "เชื่อม SAP อย่างทนทานต่อความผิดพลาด"),
      L("Architecture rules enforced by tests", "บังคับกฎสถาปัตยกรรมด้วย test"),
    ],
    stack: [".NET 10", "MediatR", "EF Core", "SQL Server", "Redis", "SignalR", "React 19", "TanStack Query", "Tailwind CSS", "SAP", "Jenkins", "SonarQube", "Trivy", "Harbor"],
  },
  {
    slug: "factory-performance-monitor",
    tier: 1,
    domain: "manufacturing",
    title: L("Real-time Factory Performance Monitor", "ระบบติดตามประสิทธิภาพโรงงานแบบ real-time"),
    context: MFG,
    period: { from: "2026-07", to: "present" },
    role: LEAD_TEAM(6),
    summary: L(
      "Three-level production intelligence (executive → zone → material group) with OEE, scrap and an 'Action Today' engine, plus a contract-verified rewrite of the sales dashboard.",
      "ระบบข้อมูลการผลิต 3 ระดับ (ผู้บริหาร → โซน → กลุ่มวัตถุดิบ) แสดง OEE, ของเสีย และ 'Action Today' พร้อมเขียน sales dashboard ใหม่โดยตรวจ contract กับระบบเดิม",
    ),
    problem: L(
      "Production performance was reviewed a day late from ERP reports, and machine downtime and scrap reason codes rarely turned into action.",
      "ประสิทธิภาพการผลิตดูจากรายงาน ERP ช้าไป 1 วัน และรหัสสาเหตุ downtime/ของเสียของเครื่องจักรแทบไม่ถูกนำไปลงมือแก้",
    ),
    solution: L(
      "A Python ETL nets reversed ERP records into a SQL Server star schema; a .NET 10 API serves drill-down KPIs and maps reason codes to recommended actions; SignalR alerts reach a tablet PWA on the floor in under two seconds.",
      "Python ETL หักล้างรายการ ERP ที่ถูกกลับรายการแล้วโหลดเข้า star schema บน SQL Server ให้ .NET 10 API แสดง KPI แบบ drill-down และจับคู่รหัสสาเหตุกับแนวทางแก้ไข SignalR ส่งแจ้งเตือนถึง PWA บนแท็บเล็ตหน้างานภายในไม่ถึง 2 วินาที",
    ),
    architecture: {
      style: L("Clean Architecture + CQRS per app, BFF over the MES API, monorepo deployed as one stack", "Clean Architecture + CQRS แยกแต่ละแอป มี BFF ครอบ MES API เป็น monorepo ที่ deploy เป็น stack เดียว"),
      points: [
        L("EF Core for commands, Dapper for reads, Redis cache-aside and a columnstore star schema.", "ใช้ EF Core ฝั่ง command, Dapper ฝั่ง read, Redis แบบ cache-aside และ star schema แบบ columnstore"),
        L("Sales BFF calls downstream APIs with the signed-in user's token; no stored service credentials.", "Sales BFF เรียก API ปลายทางด้วย token ของผู้ใช้เอง ไม่เก็บ credential ของ service"),
        L("Contract fixtures and parity scripts guarantee identical JSON to the legacy dashboard.", "ใช้ contract fixture และ parity script รับประกันว่า JSON ตรงกับ dashboard เดิมทุกไบต์"),
      ],
    },
    engineering: [
      L("~270 test files across xUnit, Vitest, pytest, Playwright and k6.", "~270 test file ครอบคลุม xUnit, Vitest, pytest, Playwright และ k6"),
      L("Path-impact CI, source lock and a single-writer combined stack deploy.", "CI แบบวิเคราะห์ path ที่กระทบ, source lock และ deploy stack รวมแบบ single-writer"),
      L("Security headers, CSRF and origin checks, rate limiting, digest-pinned base images.", "Security header, ตรวจ CSRF และ origin, rate limiting และ base image ที่ pin ด้วย digest"),
    ],
    management: [
      L("16-week, 8-sprint Scrum plan with KPI definitions agreed up front.", "แผน Scrum 16 สัปดาห์ 8 sprint และตกลงนิยาม KPI ตั้งแต่ต้น"),
      L("Delivered with a 10-role AI engineering team (architect, backend, data, QA, reviewer…) under human review.", "ส่งมอบด้วยทีม AI 10 บทบาท (architect, backend, data, QA, reviewer ฯลฯ) ภายใต้การ review ของคน"),
      L("344 commits with conventional, scoped messages.", "344 commit ใช้ conventional commit แบบระบุ scope"),
    ],
    highlights: [
      L("Alerts to the floor in < 2 s", "แจ้งเตือนถึงหน้างานภายใน < 2 วินาที"),
      L("Legacy parity proven by contract tests", "พิสูจน์ความเข้ากันกับระบบเดิมด้วย contract test"),
      L("~270 test files across 5 frameworks", "~270 test file ใน 5 framework"),
    ],
    stack: [".NET 10", "MediatR", "Dapper", "SQL Server", "Redis", "SignalR", "Web Push", "React 19", "PWA", "Python ETL", "Jenkins", "Playwright", "k6"],
  },
  {
    slug: "warehouse-control-system",
    tier: 1,
    domain: "supply-chain",
    title: L("Finished-goods Warehouse Control System", "ระบบควบคุมคลังสินค้าสำเร็จรูป (WCS)"),
    context: MFG,
    period: { from: "2026-06", to: "present" },
    role: LEAD_TEAM(6),
    summary: L(
      "Tracks every batch and pallet by shelf location from production receipt to container loading, with handheld scanning and SAP posting.",
      "ติดตามทุก batch และ pallet ตามตำแหน่งชั้นวาง ตั้งแต่รับจากการผลิตจนโหลดตู้คอนเทนเนอร์ ใช้เครื่องสแกนมือถือและโพสต์เข้า SAP",
    ),
    problem: L(
      "The warehouse needed to know where each batch sits and enforce receive, store, move, count, pick and load steps, with an auditable ledger kept in sync with SAP and MES.",
      "คลังต้องรู้ตำแหน่งของทุก batch และบังคับขั้นตอนรับ จัดเก็บ ย้าย ตรวจนับ หยิบ และโหลด พร้อมบัญชีการเคลื่อนไหวที่ตรวจสอบได้และตรงกับ SAP/MES",
    ),
    solution: L(
      "A .NET 10 backend and a React 19 PWA, also packaged as an Android app for handheld scanners, covering receiving with MES fallback, shelf moves, stock counts with audit and reopen, pick lists, load checks, a 2D/3D shelf viewer and a real-time control-center dashboard.",
      "Backend .NET 10 และ React 19 PWA ที่แพ็กเป็นแอป Android สำหรับเครื่องสแกน ครอบคลุมการรับสินค้า (fallback ไป MES), ย้ายชั้นวาง, ตรวจนับพร้อม audit/reopen, pick list, ตรวจโหลด, มุมมองชั้นวาง 2D/3D และ dashboard ศูนย์ควบคุมแบบ real-time",
    ),
    architecture: {
      style: L("Clean Architecture + DDD with custom CQRS and ports & adapters", "Clean Architecture + DDD ใช้ CQRS ที่เขียนเอง และ ports & adapters"),
      points: [
        L("Adapters isolate SAP (RFC), MES and PLC/SCADA equipment; the hardware is simulated in tests.", "Adapter แยก SAP (RFC), MES และอุปกรณ์ PLC/SCADA โดยจำลองฮาร์ดแวร์ในการทดสอบ"),
        L("Immutable movement ledger as the audit trail.", "บัญชีการเคลื่อนไหวแบบแก้ไขไม่ได้ทำหน้าที่เป็น audit trail"),
        L("SignalR push for the live control center; Capacitor plugins for thermal printing and OCR.", "SignalR push สำหรับศูนย์ควบคุม และ Capacitor plugin สำหรับพิมพ์ฉลากความร้อนและ OCR"),
      ],
    },
    engineering: [
      L("~85 automated test files across backend and frontend, plus Playwright flows.", "~85 test file อัตโนมัติทั้ง backend และ frontend พร้อม Playwright"),
      L("Mandatory SonarQube gate, Trivy scans, Harbor images and Portainer deploys with UAT migration validation.", "SonarQube gate แบบบังคับ, Trivy, image บน Harbor และ deploy ผ่าน Portainer พร้อมตรวจ migration บน UAT"),
    ],
    management: [
      L("570 commits and ~159 PR merges from a team including interns, working in phased plans.", "570 commit และ merge PR ~159 ครั้ง ทีมรวมนักศึกษาฝึกงาน ทำงานตามแผนเป็นเฟส"),
      L("User manual, CI/CD guide and domain glossary for onboarding.", "มีคู่มือผู้ใช้ คู่มือ CI/CD และอภิธานศัพท์โดเมนสำหรับ onboard"),
    ],
    highlights: [
      L("Web + Android handheld from one codebase", "เว็บ + Android handheld จาก codebase เดียว"),
      L("SAP, MES and equipment behind adapters", "SAP, MES และอุปกรณ์ แยกผ่าน adapter"),
      L("2D/3D warehouse visualisation", "แสดงคลังสินค้าแบบ 2D/3D"),
    ],
    stack: [".NET 10", "EF Core", "SQL Server", "SignalR", "SAP RFC", "React 19", "PWA", "Capacitor (Android)", "Jenkins", "SonarQube", "Trivy"],
  },
  {
    slug: "export-shipping-platform",
    tier: 1,
    domain: "supply-chain",
    title: L("Export Shipping & Logistics Platform", "แพลตฟอร์มบริหารการส่งออกและโลจิสติกส์"),
    context: MFG,
    period: { from: "2026-01", to: "present" },
    role: LEAD_TEAM(6),
    summary: L(
      "Digitizes the export workflow from sale-order grouping and carrier booking to container loading, expenses and profitability, with AI document reading.",
      "เปลี่ยนงานส่งออกเป็นดิจิทัล ตั้งแต่จัดกลุ่ม sale order และจองเรือ ไปจนถึงโหลดตู้ ค่าใช้จ่าย และกำไร พร้อม AI อ่านเอกสาร",
    ),
    problem: L(
      "Manual export and accounting work meant duplicate data entry, slow invoice checks and little visibility of actual versus estimated cost.",
      "งานส่งออกและบัญชีแบบ manual ทำให้คีย์ข้อมูลซ้ำ ตรวจใบแจ้งหนี้ช้า และเห็นต้นทุนจริงเทียบประมาณการได้น้อย",
    ),
    solution: L(
      "A seven-stage shipment workflow: carrier booking PDFs and vendor invoices are parsed by per-carrier and per-vendor parsers with an LLM fallback; packing and pallet planning, QR-based loading with VGM, a three-step expense flow with withholding tax, and KPI/profitability dashboards.",
      "Workflow การส่งออก 7 ขั้น อ่าน PDF ใบจองจากสายเรือและใบแจ้งหนี้ด้วย parser แยกตามสายเรือ/ผู้ขาย และใช้ LLM เป็น fallback มีวางแผนบรรจุและพาเลท, โหลดตู้ด้วย QR พร้อม VGM, ขั้นตอนค่าใช้จ่าย 3 ขั้นพร้อมภาษีหัก ณ ที่จ่าย และ dashboard KPI/กำไร",
    ),
    architecture: {
      style: L("Clean Architecture layered monolith with a React PWA", "Clean Architecture แบบ layered monolith คู่กับ React PWA"),
      points: [
        L("Factory and strategy patterns for carrier-specific prompts and vendor parsers.", "ใช้ factory และ strategy pattern สำหรับ prompt ตามสายเรือและ parser ตามผู้ขาย"),
        L("Integrations: ERP/SAP, MES weighing, EDI, vessel tracking, central-bank FX rates, object storage.", "เชื่อมต่อ ERP/SAP, ระบบชั่งน้ำหนักจาก MES, EDI, ติดตามเรือ, อัตราแลกเปลี่ยนธนาคารกลาง และ object storage"),
        L("Storage abstraction (filesystem / MinIO) with retention clean-up; SignalR and Web Push notifications.", "Storage abstraction (filesystem/MinIO) พร้อมล้างไฟล์ตามอายุ และแจ้งเตือนผ่าน SignalR/Web Push"),
      ],
    },
    engineering: [
      L("~160 automated test files (xUnit + Vitest) on a 1,450-file codebase.", "~160 test file อัตโนมัติ (xUnit + Vitest) บน codebase 1,450 ไฟล์"),
      L("JWT + six-role RBAC delegated to the central identity service.", "JWT + RBAC 6 บทบาท โดยใช้บริการ identity กลาง"),
      L("Jenkins → Harbor → Portainer: automatic UAT, approver-gated production.", "Jenkins → Harbor → Portainer: UAT อัตโนมัติ production ต้องผ่านผู้อนุมัติ"),
    ],
    management: [
      L("561 commits and ~126 PR merges; largely conventional commits.", "561 commit และ merge PR ~126 ครั้ง ส่วนใหญ่ใช้ conventional commit"),
      L("AI-agent framework with architect, backend, frontend, DevOps and QA roles plus shared memory.", "ใช้ AI agent framework บทบาท architect, backend, frontend, DevOps และ QA พร้อม memory ร่วม"),
    ],
    highlights: [
      L("LLM-assisted booking & invoice capture", "อ่านใบจองและใบแจ้งหนี้ด้วย LLM"),
      L("8+ external integrations", "เชื่อมระบบภายนอก 8+ ระบบ"),
      L("Actual-vs-estimate cost visibility", "เห็นต้นทุนจริงเทียบประมาณการ"),
    ],
    stack: [".NET 10", "EF Core", "SQL Server", "Redis", "SignalR", "OpenAI", "Tesseract OCR", "React 19", "PWA", "MinIO", "Jenkins", "Portainer"],
  },
  {
    slug: "procurement-control-tower",
    tier: 1,
    domain: "supply-chain",
    title: L("Procurement Control Tower with ML Analytics", "Procurement Control Tower พร้อม ML Analytics"),
    context: MFG,
    period: { from: "2026-03", to: "present" },
    role: LEAD_TEAM(6),
    summary: L(
      "Sourcing, negotiation, contracts, supplier registry, NCRs and approvals alongside SAP, plus ML predictions for supplier risk, lead time and spend anomalies.",
      "ระบบจัดหา เจรจา สัญญา ทะเบียนผู้ขาย NCR และการอนุมัติ ทำงานคู่กับ SAP พร้อม ML ทำนายความเสี่ยงผู้ขาย lead time และค่าใช้จ่ายผิดปกติ",
    ),
    problem: L(
      "Procurement work was scattered across tools; the goal was real-time sourcing visibility, at least 30% shorter PR-to-PO lead time, and early warning on supplier risk — while SAP stays the system of record.",
      "งานจัดซื้อกระจายหลายเครื่องมือ เป้าหมายคือเห็นสถานะการจัดหาแบบ real-time ลด lead time จาก PR ถึง PO อย่างน้อย 30% และเตือนความเสี่ยงผู้ขายล่วงหน้า โดย SAP ยังเป็นระบบหลักของข้อมูล",
    ),
    solution: L(
      "A .NET 10 backend organized as vertical feature slices, a React 19 frontend with role-based workspaces, secure token links so external vendors can quote and respond, read-only SAP PR/PO views, and a Python FastAPI service with XGBoost/scikit-learn models.",
      "Backend .NET 10 แบ่งเป็น vertical slice ตามฟีเจอร์ frontend React 19 แยก workspace ตามบทบาท ลิงก์แบบ token ที่ปลอดภัยให้ผู้ขายภายนอกเสนอราคาและตอบกลับได้ ดู PR/PO จาก SAP แบบอ่านอย่างเดียว และบริการ Python FastAPI ที่ใช้โมเดล XGBoost/scikit-learn",
    ),
    architecture: {
      style: L("Clean Architecture modular monolith + Python ML microservice", "Clean Architecture modular monolith + Python ML microservice"),
      points: [
        L("MediatR CQRS with a FluentValidation pipeline.", "CQRS ด้วย MediatR พร้อม pipeline ของ FluentValidation"),
        L("SignalR live channel with a Redis backplane for horizontal scale.", "ช่องทาง real-time ด้วย SignalR และ Redis backplane รองรับการขยายแนวนอน"),
        L("Liveness and readiness probes covering the database, Redis and the live channel.", "Liveness และ readiness probe ครอบคลุมฐานข้อมูล Redis และช่องทาง real-time"),
      ],
    },
    engineering: [
      L("~280 test files including HTTP integration tests that check for price-data leaks.", "~280 test file รวม HTTP integration test ที่ตรวจการรั่วของข้อมูลราคา"),
      L("SonarQube, Trivy, Gitleaks and a dependency-audit gate; UAT backup and migration validation.", "SonarQube, Trivy, Gitleaks และ dependency audit gate พร้อม backup และตรวจ migration บน UAT"),
    ],
    management: [
      L("~28 ADRs in a decision log; sprint plans and a user manual with screenshots.", "บันทึกการตัดสินใจ ~28 ADR มีแผน sprint และคู่มือผู้ใช้พร้อมภาพหน้าจอ"),
      L("398 commits, ~94 PR merges; agents for architect, BA, QA and SAP data scouting.", "398 commit, merge PR ~94 ครั้ง ใช้ agent บทบาท architect, BA, QA และสำรวจข้อมูล SAP"),
    ],
    highlights: [
      L("Polyglot .NET + Python ML", "ผสาน .NET กับ Python ML"),
      L("~28 ADRs", "~28 ADR"),
      L("Data-leak tests on vendor pricing", "Test ป้องกันข้อมูลราคาผู้ขายรั่วไหล"),
    ],
    stack: [".NET 10", "MediatR", "FluentValidation", "SQL Server", "Redis", "SignalR", "React 19", "Python FastAPI", "XGBoost", "scikit-learn", "Jenkins", "SonarQube"],
  },
  {
    slug: "ai-tax-invoice-capture",
    tier: 1,
    domain: "ai",
    title: L("AI Tax-invoice Capture with Direct SAP Posting", "ระบบ AI อ่านใบกำกับภาษี และโพสต์เข้า SAP โดยตรง"),
    context: MFG,
    period: { from: "2026-11", to: "present" },
    role: LEAD_TEAM(3),
    summary: L(
      "LLM-based extraction of scanned purchase tax invoices, human-in-the-loop review, then SAP FI simulate/post/reverse through custom RFC function modules.",
      "ใช้ LLM อ่านใบกำกับภาษีซื้อที่สแกน ให้คนตรวจทาน แล้ว simulate/post/reverse เอกสาร FI ใน SAP ผ่าน RFC function module ที่พัฒนาเอง",
    ),
    problem: L(
      "Accounting keyed every purchase tax invoice into SAP by hand each tax period.",
      "ฝ่ายบัญชีต้องคีย์ใบกำกับภาษีซื้อทุกใบเข้า SAP เองทุกรอบภาษี",
    ),
    solution: L(
      "Batch upload splits files into pages; a background worker extracts fields with confidence levels and skip reasons; users confirm rows with optimistic concurrency and vendor suggestions; results export to the SAP template or post directly to SAP.",
      "อัปโหลดเป็นชุดแล้วแยกเป็นหน้า background worker ดึงข้อมูลพร้อมระดับความมั่นใจและเหตุผลที่ข้าม ผู้ใช้ยืนยันรายการด้วย optimistic concurrency และคำแนะนำผู้ขาย แล้ว export เป็น template ของ SAP หรือโพสต์เข้า SAP โดยตรง",
    ),
    architecture: {
      style: L("Clean Architecture + CQRS with a background extraction queue", "Clean Architecture + CQRS พร้อมคิวประมวลผลเบื้องหลัง"),
      points: [
        L("Gateways for the LLM and SAP RFC with fakes for testing.", "Gateway สำหรับ LLM และ SAP RFC พร้อม fake สำหรับทดสอบ"),
        L("Daily AI cost-budget guard and ProblemDetails error contract.", "จำกัดงบค่า AI รายวัน และใช้ ProblemDetails เป็นรูปแบบ error"),
        L("Per-menu permissions resolved from the central admin portal.", "สิทธิ์รายเมนูดึงจาก admin portal กลาง"),
      ],
    },
    engineering: [
      L("~51 test files including architecture tests that ban raw SQL.", "~51 test file รวม architecture test ที่ห้าม raw SQL"),
      L("Gitleaks, mandatory SonarQube gate, Trivy, Harbor digests, approval-gated production with post-deploy release verification.", "Gitleaks, SonarQube gate แบบบังคับ, Trivy, Harbor digest และ production ที่ต้องอนุมัติ พร้อมตรวจ release หลัง deploy"),
    ],
    management: [
      L("From first commit to a production-grade pipeline in about three weeks.", "จาก commit แรกถึง pipeline ระดับ production ในประมาณ 3 สัปดาห์"),
      L("Spec and plan documents drive AI-assisted implementation.", "ใช้เอกสาร spec และแผนงานกำกับการพัฒนาด้วย AI"),
    ],
    highlights: [
      L("Human-in-the-loop AI", "AI ที่มีคนตรวจทานในขั้นตอน"),
      L("Custom ABAP RFC for post & reverse", "ABAP RFC ที่พัฒนาเองสำหรับ post และ reverse"),
      L("Built in ~3 weeks", "พัฒนาเสร็จในราว 3 สัปดาห์"),
    ],
    stack: [".NET 10", "MediatR", "EF Core", "SQL Server", "Claude API", "SAP RFC", "ABAP", "MinIO", "Jenkins", "SonarQube", "Trivy"],
  },
  {
    slug: "audit-capa-qms",
    tier: 1,
    domain: "governance",
    title: L("Audit & CAPA Quality Management System", "ระบบบริหารคุณภาพ Audit และ CAPA"),
    context: MFG,
    period: { from: "2025-12", to: "present" },
    role: LEAD_TEAM(4),
    summary: L(
      "Internal, supplier and customer audits with CAPA follow-up, a supplier NCR portal and executive dashboards.",
      "ระบบตรวจประเมินภายใน ผู้ขาย และลูกค้า พร้อมติดตาม CAPA, portal NCR สำหรับผู้ขาย และ dashboard ผู้บริหาร",
    ),
    problem: L(
      "Audits ran on spreadsheets and paper, making findings, corrective actions and supplier non-conformances hard to control and report.",
      "การตรวจประเมินใช้ spreadsheet และกระดาษ ทำให้ควบคุมและรายงานข้อบกพร่อง การแก้ไข และ non-conformance ของผู้ขายได้ยาก",
    ),
    solution: L(
      "A PDCA workflow with an audit status machine and score calculator, auditee and supplier portals (separate authentication), reminders for overdue CAPA and NCR verification, PDF/Excel output and real-time notifications.",
      "Workflow แบบ PDCA มี state machine ของการตรวจและตัวคำนวณคะแนน, portal ผู้รับการตรวจและผู้ขาย (ยืนยันตัวตนแยก), แจ้งเตือน CAPA เกินกำหนดและการตรวจ NCR, ออก PDF/Excel และแจ้งเตือน real-time",
    ),
    architecture: {
      style: L("Layered ASP.NET Core API + React SPA behind Nginx", "ASP.NET Core API แบบ layered + React SPA ผ่าน Nginx"),
      points: [
        L("41 controllers, 4 SignalR hubs, 110+ EF Core migrations.", "41 controller, SignalR 4 hub, EF Core migration 110+ รายการ"),
        L("Hosted background services for reminders; health checks for DB, storage and migrations.", "Background service สำหรับการแจ้งเตือน และ health check ของฐานข้อมูล storage และ migration"),
        L("Rate limiting, CSP headers, CODEOWNERS and branch protection.", "Rate limiting, CSP header, CODEOWNERS และ branch protection"),
      ],
    },
    engineering: [
      L("Unit + integration (WebApplicationFactory) + Playwright E2E test layers.", "Test หลายชั้น: unit + integration (WebApplicationFactory) + Playwright E2E"),
      L("Production promotes the exact UAT image with a named approver and rollback support.", "Production ใช้ image เดียวกับที่ผ่าน UAT ต้องมีผู้อนุมัติที่ระบุชื่อ และ rollback ได้"),
    ],
    management: [
      L("598 commits and 272 PR merges over a year; separate main, production and demo branches.", "598 commit และ merge PR 272 ครั้งในหนึ่งปี แยก branch main, production และ demo"),
      L("~90 KB bilingual README documenting 120+ endpoints, roles and data model.", "README สองภาษาขนาด ~90 KB อธิบาย endpoint 120+ รายการ บทบาท และ data model"),
    ],
    highlights: [
      L("Supplier portal with separate auth", "Portal ผู้ขายที่ยืนยันตัวตนแยก"),
      L("Same-image UAT → PROD promotion", "Promote image เดียวกันจาก UAT → PROD"),
      L("Automated CAPA reminders", "แจ้งเตือน CAPA อัตโนมัติ"),
    ],
    stack: [".NET 10", "EF Core", "SQL Server", "SignalR", "QuestPDF", "React 19", "MinIO", "Jenkins", "SonarQube", "Trivy", "Harbor", "Portainer"],
  },
  {
    slug: "enterprise-risk-intelligence",
    tier: 1,
    domain: "governance",
    title: L("Enterprise Risk Intelligence Platform", "แพลตฟอร์มบริหารความเสี่ยงองค์กร"),
    context: MFG,
    period: { from: "2026-05", to: "present" },
    role: LEAD_TEAM(5),
    summary: L(
      "Risk register, controls, evidence, approvals and strategy KPIs with an AI copilot — built to replace a legacy module and embed back into the corporate portal.",
      "ทะเบียนความเสี่ยง การควบคุม หลักฐาน การอนุมัติ และ KPI เชิงกลยุทธ์ พร้อม AI copilot พัฒนาเพื่อแทนโมดูลเดิมและฝังกลับเข้า portal องค์กร",
    ),
    problem: L(
      "A legacy risk module had to be replaced by a secure, auditable product that preserves behaviour and accepts the existing portal's tokens.",
      "ต้องแทนโมดูลความเสี่ยงเดิมด้วยระบบที่ปลอดภัย ตรวจสอบได้ ทำงานเหมือนเดิม และรับ token ของ portal เดิมได้",
    ),
    solution: L(
      "Risk journey and wizard, controls, evidence custody, KPI activities and strategy objectives, semantic audit events and LLM-powered summaries and natural-language queries — delivered as a PWA and as portal-embedded slices.",
      "Risk journey และ wizard, การควบคุม, การดูแลหลักฐาน, กิจกรรม KPI และวัตถุประสงค์เชิงกลยุทธ์, audit event เชิงความหมาย และสรุป/ค้นหาด้วยภาษาธรรมชาติผ่าน LLM ส่งมอบทั้งเป็น PWA และส่วนที่ฝังใน portal",
    ),
    architecture: {
      style: L("Modular monolith, N-tier with MediatR handlers, contract-first OpenAPI", "Modular monolith แบบ N-tier ด้วย MediatR handler และ OpenAPI แบบ contract-first"),
      points: [
        L("Dual-issuer JWT: a policy scheme routes tokens to the product's own login or the portal's identity.", "JWT สองผู้ออก: policy scheme ส่ง token ไปยัง login ของระบบเองหรือ identity ของ portal"),
        L("Fail-closed, directory-based authorization with per-token caching and startup configuration guards.", "ตรวจสิทธิ์แบบ fail-closed จาก directory พร้อม cache ราย token และตรวจ config ตอนเริ่มระบบ"),
        L("Architecture evolution recorded in ADRs and enforced by architecture tests.", "บันทึกวิวัฒนาการสถาปัตยกรรมใน ADR และบังคับด้วย architecture test"),
      ],
    },
    engineering: [
      L("~370 test files including AI-evaluation tests and visual regression.", "~370 test file รวม AI evaluation test และ visual regression"),
      L("Gitleaks, SonarQube gates (backend + frontend), Trivy, Harbor, approval-gated Portainer deploys; OpenTelemetry tracing.", "Gitleaks, SonarQube gate (backend + frontend), Trivy, Harbor และ deploy ผ่าน Portainer ที่ต้องอนุมัติ พร้อม OpenTelemetry tracing"),
    ],
    management: [
      L("Spec-driven development with 36 ADRs, threat model and data-classification specs.", "พัฒนาแบบ spec-driven มี ADR 36 ฉบับ, threat model และ spec การจัดชั้นข้อมูล"),
      L("Task-ID–linked commits under an agent contract with owner sign-off on decisions.", "Commit ผูกกับ task ID ภายใต้สัญญาการทำงานของ agent โดยเจ้าของระบบอนุมัติการตัดสินใจ"),
    ],
    highlights: [
      L("36 ADRs", "ADR 36 ฉบับ"),
      L("Fail-closed dual-issuer auth", "Auth สองผู้ออกแบบ fail-closed"),
      L("AI copilot with evaluation tests", "AI copilot พร้อม evaluation test"),
    ],
    stack: [".NET 10", "MediatR", "EF Core", "SQL Server", "Claude API", "OpenTelemetry", "React 19", "PWA", "Playwright", "Jenkins", "SonarQube", "Trivy"],
  },
  {
    slug: "claims-complaints-platform",
    tier: 1,
    domain: "governance",
    title: L("Customer Claims & Complaints Platform", "ระบบบริหารเคลมและข้อร้องเรียนลูกค้า"),
    context: MFG,
    period: { from: "2024-05", to: "present" },
    role: L("Lead developer & architect · team of ~8", "นักพัฒนาหลักและสถาปนิก · ทีม ~8 คน"),
    summary: L(
      "Production API for end-to-end claims: intake, root cause, documents and e-signatures, credit notes, returns and warehouse intake across six departments.",
      "API ระดับ production สำหรับเคลมครบวงจร: รับเรื่อง วิเคราะห์สาเหตุ เอกสารและลายเซ็นอิเล็กทรอนิกส์ ใบลดหนี้ การคืนสินค้า และรับคืนเข้าคลัง ครอบคลุม 6 แผนก",
    ),
    problem: L(
      "Claims crossed sales, quality, warehouse, shipping, accounting and finance with no traceable chain of approvals, credit notes and returns.",
      "เคลมต้องผ่านฝ่ายขาย คุณภาพ คลัง ขนส่ง บัญชี และการเงิน โดยไม่มีสายการอนุมัติ ใบลดหนี้ และการคืนสินค้าที่ตรวจสอบย้อนกลับได้",
    ),
    solution: L(
      "28 controllers covering case types, cause analysis, signatures with stamping, SAP proof attachments, credit notes, returns and an internal document workflow guarded by an EF Core interceptor; AI insights summarise cases.",
      "28 controller ครอบคลุมประเภทเคส การวิเคราะห์สาเหตุ ลายเซ็นพร้อมตราประทับ ไฟล์หลักฐานจาก SAP ใบลดหนี้ การคืนสินค้า และ workflow เอกสารภายในที่ควบคุมด้วย EF Core interceptor พร้อม AI สรุปเคส",
    ),
    architecture: {
      style: L("N-tier REST API behind the YARP gateway", "REST API แบบ N-tier ผ่าน YARP gateway"),
      points: [
        L("Transactional outbox with MassTransit/RabbitMQ.", "Transactional outbox ด้วย MassTransit/RabbitMQ"),
        L("Feature flags for staged production rollout; strictly additive API contract changes.", "Feature flag สำหรับปล่อยฟีเจอร์ทีละขั้น และเปลี่ยน API contract แบบเพิ่มเท่านั้น"),
        L("Department-based authorization policies and rate limiting.", "นโยบายสิทธิ์ตามแผนกและ rate limiting"),
      ],
    },
    engineering: [
      L("~1,750 xUnit test cases.", "xUnit test ~1,750 case"),
      L("Schema preflight against the target database, NuGet audit, Trivy, SonarQube, approval-gated production.", "ตรวจ schema กับฐานข้อมูลปลายทางก่อน deploy, NuGet audit, Trivy, SonarQube และ production ที่ต้องอนุมัติ"),
    ],
    management: [
      L("Evolved over 2.5 years with ~8 contributors and separate UAT/production branches.", "พัฒนาต่อเนื่อง 2.5 ปีกับผู้ร่วมพัฒนา ~8 คน แยก branch UAT/production"),
      L("Production rollout runbooks and a 54 KB .NET development guide for the team.", "Runbook การ rollout production และคู่มือพัฒนา .NET ขนาด 54 KB สำหรับทีม"),
    ],
    highlights: [
      L("2.5 years in production", "ใช้งานจริง 2.5 ปี"),
      L("~1,750 automated tests", "~1,750 test อัตโนมัติ"),
      L("Outbox + feature-flagged rollouts", "Outbox + ปล่อยฟีเจอร์ด้วย feature flag"),
    ],
    stack: [".NET 10", "EF Core", "SQL Server", "MassTransit", "RabbitMQ", "MinIO", "OpenAI", "Jenkins", "SonarQube", "Trivy", "Harbor", "Portainer"],
  },
  {
    slug: "annual-performance-evaluation",
    tier: 1,
    domain: "people",
    title: L("Annual Performance Evaluation System", "ระบบประเมินผลการปฏิบัติงานประจำปี"),
    context: MFG,
    period: { from: "2026-08", to: "present" },
    role: LEAD_TEAM(6),
    summary: L(
      "KPI plans, supervisor evaluations, attendance and discipline input, chain-of-command approvals and an immutable audit trail for confidential HR data.",
      "แผน KPI การประเมินโดยหัวหน้า ข้อมูลการมาทำงานและวินัย การอนุมัติตามสายบังคับบัญชา และ audit trail ที่แก้ไขไม่ได้ สำหรับข้อมูล HR ที่เป็นความลับ",
    ),
    problem: L(
      "Evaluations ran in Excel with no status tracking, auditability or controlled access to sensitive HR data.",
      "การประเมินทำใน Excel ไม่มีการติดตามสถานะ ตรวจสอบย้อนหลังไม่ได้ และควบคุมการเข้าถึงข้อมูล HR ที่อ่อนไหวไม่ได้",
    ),
    solution: L(
      "A .NET 10 backend organized by business area, with a worker host and DB migrator, plus a React 19 PWA: KPI plan lifecycle with Excel import preview, hierarchical approvals, signed policy documents and evidence in object storage.",
      "Backend .NET 10 แบ่งตามพื้นที่ธุรกิจ มี worker host และ DB migrator คู่กับ React 19 PWA รองรับวงจรแผน KPI พร้อมพรีวิวการนำเข้า Excel, การอนุมัติตามลำดับชั้น, เอกสารนโยบายที่ลงนาม และหลักฐานใน object storage",
    ),
    architecture: {
      style: L("Clean Architecture modular monolith with separate Worker and Migrator hosts", "Clean Architecture modular monolith แยก Worker และ Migrator host"),
      points: [
        L("Transactional outbox with leased batch dispatch and backoff.", "Transactional outbox แบบ dispatch เป็นชุดด้วย lease และ backoff"),
        L("Capability-based RBAC: every use case calls a guard inside the transaction; no self-approval.", "RBAC แบบ capability: ทุก use case เรียก guard ภายใน transaction และห้ามอนุมัติตัวเอง"),
        L("Field-level redaction of discipline data; OpenTelemetry with PII stripped.", "ปิดบังข้อมูลวินัยระดับฟิลด์ และ OpenTelemetry ที่ตัด PII ออก"),
      ],
    },
    engineering: [
      L("Six backend test projects (~2,700 test cases): unit, integration with Testcontainers, contract, architecture and migration tests.", "Backend test 6 โปรเจกต์ (~2,700 test case): unit, integration ด้วย Testcontainers, contract, architecture และ migration test"),
      L("~207 frontend test files (Vitest + Playwright); synthetic test data only.", "Frontend test ~207 ไฟล์ (Vitest + Playwright) ใช้เฉพาะข้อมูลทดสอบสังเคราะห์"),
    ],
    management: [
      L("656 commits and 100+ PRs in four months; currently on UAT.", "656 commit และ PR 100+ รายการใน 4 เดือน ปัจจุบันอยู่บน UAT"),
      L("Decision log including an explicit AI-development policy.", "Decision log รวมนโยบายการพัฒนาด้วย AI อย่างชัดเจน"),
    ],
    highlights: [
      L("~2,700 backend tests", "~2,700 backend test"),
      L("Capability RBAC + separation of duties", "Capability RBAC + การแบ่งแยกหน้าที่"),
      L("PII-safe observability", "Observability ที่ปลอดภัยต่อ PII"),
    ],
    stack: [".NET 10", "EF Core", "SQL Server", "OpenTelemetry", "Testcontainers", "React 19", "PWA", "MinIO", "Jenkins", "SonarQube", "Trivy"],
  },
  {
    slug: "engineering-team-cockpit",
    tier: 1,
    domain: "people",
    title: L("Engineering Team Lead Cockpit", "Team Lead Cockpit แพลตฟอร์มบริหารทีมพัฒนา"),
    context: L("In-house software development department", "ฝ่ายพัฒนาซอฟต์แวร์ภายในองค์กร"),
    period: { from: "2026-01", to: "present" },
    role: L("Architect & lead developer (main contributor)", "สถาปนิกและนักพัฒนาหลัก (ผู้ commit มากที่สุด)"),
    summary: L(
      "Planning, daily tasks, time tracking, meetings, support SLAs and evidence-based performance KPIs for development teams.",
      "วางแผนงาน งานรายวัน บันทึกเวลา การประชุม SLA งาน support และ KPI ผลงานที่อ้างอิงหลักฐาน สำหรับทีมพัฒนา",
    ),
    problem: L(
      "Team leads needed to see ownership, next work and blockers, and to base performance reviews on verifiable evidence rather than opinion.",
      "หัวหน้าทีมต้องเห็นว่าใครรับผิดชอบอะไร งานถัดไปคืออะไร ติดขัดตรงไหน และประเมินผลงานจากหลักฐานที่ตรวจสอบได้แทนความเห็น",
    ),
    solution: L(
      "Kanban, epics, sprints with daily snapshots, roadmap and calendar, timers and worklogs, meeting agendas, support tickets with response/resolution SLAs, chat and notifications, KPI templates with evidence — and code-quality metrics computed from verified pull-request and review data.",
      "Kanban, epic, sprint พร้อม snapshot รายวัน, roadmap และปฏิทิน, ตัวจับเวลาและ worklog, วาระประชุม, ticket support พร้อม SLA การตอบ/แก้ไข, แชตและการแจ้งเตือน, template KPI พร้อมหลักฐาน และตัวชี้วัดคุณภาพโค้ดจากข้อมูล pull request และ review ที่ตรวจสอบแล้ว",
    ),
    architecture: {
      style: L("Modular monolith with five capability modules (ADR-documented)", "Modular monolith 5 capability module (บันทึกใน ADR)"),
      points: [
        L("Core → Infrastructure → API dependency direction enforced by architecture tests.", "ทิศทาง dependency Core → Infrastructure → API บังคับด้วย architecture test"),
        L("Integrations: source-control platforms (OAuth, webhooks), issue trackers, LLM review of task plans.", "เชื่อมแพลตฟอร์ม source control (OAuth, webhook), issue tracker และ LLM ช่วย review แผนงาน"),
        L("Background workers for SLA timers; per-page error boundaries with a client error ring buffer.", "Background worker สำหรับจับเวลา SLA และ error boundary รายหน้าพร้อม ring buffer เก็บ error ฝั่ง client"),
      ],
    },
    engineering: [
      L("~2,550 backend tests and ~135 frontend tests with a coverage threshold.", "Backend test ~2,550 และ frontend test ~135 พร้อมเกณฑ์ coverage"),
      L("OpenTelemetry (OTLP + Prometheus); release pipeline with DBA approval and migration SHA-256 checksums.", "OpenTelemetry (OTLP + Prometheus) และ release pipeline ที่ต้องผ่าน DBA อนุมัติพร้อม checksum SHA-256 ของ migration"),
    ],
    management: [
      L("615 commits and 170+ PRs, 388 of the commits by me.", "615 commit และ PR 170+ รายการ โดย 388 commit เป็นของผม"),
      L("Explicit KPI attribution rules so metrics are fair and auditable.", "กำหนดกฎการนับ KPI ชัดเจนเพื่อให้ยุติธรรมและตรวจสอบได้"),
    ],
    highlights: [
      L("Evidence-based engineering KPIs", "KPI วิศวกรรมจากหลักฐานจริง"),
      L("~2,550 backend tests", "~2,550 backend test"),
      L("DBA-gated migrations", "Migration ที่ต้องผ่าน DBA"),
    ],
    stack: [".NET 10", "EF Core", "SQL Server", "SignalR", "OpenTelemetry", "React 19", "PWA", "Jenkins", "SonarQube", "Trivy"],
  },
  {
    slug: "secret-config-platform",
    tier: 1,
    domain: "platform",
    title: L("Centralized Secret & Configuration Platform", "แพลตฟอร์มจัดการ Secret และ Configuration ส่วนกลาง"),
    context: L("Enterprise platform team", "ทีมแพลตฟอร์มองค์กร"),
    period: { from: "2026-10", to: "present" },
    role: L("Architect & lead developer (~79% of commits)", "สถาปนิกระบบและนักพัฒนาหลัก (~79% ของ commit)"),
    summary: L(
      "Self-hosted, Vault-style secret and config management with envelope encryption, scoped machine tokens, dynamic leases and live reload SDKs.",
      "ระบบจัดการ secret และ config แบบ self-hosted แนว Vault มี envelope encryption, machine token แบบจำกัดขอบเขต, dynamic lease และ SDK ที่ reload ค่าได้ทันที",
    ),
    problem: L(
      "Passwords, connection strings and keys lived in Git and appsettings files with no governance or audit across UAT and production.",
      "รหัสผ่าน connection string และ key อยู่ใน Git และไฟล์ appsettings โดยไม่มีการกำกับและ audit ทั้ง UAT และ production",
    ),
    solution: L(
      "A Minimal API backend and React 19 console: AES-256-GCM data keys wrapped by a pluggable key provider (local or Vault Transit), RBAC operators, token CIDR and key-path scopes, secret leases and rotation, webhooks and Server-Sent Events, config precedence and exporters (Kubernetes, Terraform, .env). Client SDKs for .NET, Node and Python plus a CLI.",
      "Backend แบบ Minimal API กับ console React 19: data key AES-256-GCM ห่อด้วย key provider ที่สลับได้ (local หรือ Vault Transit), RBAC สำหรับผู้ดูแล, token จำกัด CIDR และ key path, lease และ rotation ของ secret, webhook และ Server-Sent Events, ลำดับความสำคัญของ config และ exporter (Kubernetes, Terraform, .env) พร้อม SDK สำหรับ .NET, Node, Python และ CLI",
    ),
    architecture: {
      style: L("Layered modular monolith with client SDKs", "Layered modular monolith พร้อม client SDK"),
      points: [
        L("Envelope encryption (KEK/DEK) with DEK re-encryption rotation.", "Envelope encryption (KEK/DEK) พร้อม rotation โดยเข้ารหัส DEK ใหม่"),
        L("Custom .NET IConfiguration provider with hot reload over SSE and offline fallback.", "IConfiguration provider สำหรับ .NET ที่ reload ผ่าน SSE และมี offline fallback"),
        L("Range-partitioned audit log and a custom versioned migrator on PostgreSQL.", "Audit log แบบ range partition และ migrator แบบมีเวอร์ชันที่เขียนเองบน PostgreSQL"),
      ],
    },
    engineering: [
      L("~90 automated tests run against a real PostgreSQL service in GitHub Actions.", "~90 test อัตโนมัติรันกับ PostgreSQL จริงใน GitHub Actions"),
      L("Prometheus metrics endpoint; images to GHCR and Portainer webhook deploy.", "Endpoint metrics สำหรับ Prometheus, image ไปที่ GHCR และ deploy ผ่าน Portainer webhook"),
    ],
    management: [
      L("Pilot stage: deployed to UAT through GHCR and Portainer; a collaborator contributed the gateway-routes module and environment scoping.", "อยู่ในระยะ pilot: deploy ขึ้น UAT ผ่าน GHCR และ Portainer โดยมีผู้ร่วมพัฒนาทำโมดูล gateway-routes และการแยกขอบเขต environment"),
      L("Ten numbered design documents: research, blueprint, tech spec, deployment and integration case studies.", "เอกสารออกแบบ 10 ฉบับ: research, blueprint, tech spec, deployment และกรณีศึกษาการเชื่อมต่อ"),
    ],
    highlights: [
      L("AES-256-GCM envelope encryption", "Envelope encryption AES-256-GCM"),
      L("Zero-trust machine tokens", "Machine token แบบ zero-trust"),
      L("SDKs for .NET, Node and Python", "SDK สำหรับ .NET, Node และ Python"),
    ],
    stack: ["ASP.NET Core 9", "PostgreSQL 16", "React 19", "HashiCorp Vault Transit", "SSE", "Docker", "GitHub Actions", "Portainer"],
  },
  {
    slug: "devsecops-platform",
    tier: 1,
    domain: "platform",
    title: L("Self-hosted DevSecOps Platform", "แพลตฟอร์ม DevSecOps แบบ self-hosted"),
    context: L("Enterprise platform team", "ทีมแพลตฟอร์มองค์กร"),
    period: { from: "2026-08", to: "present" },
    role: L("Architect & lead developer (~97% of commits)", "สถาปนิกระบบและนักพัฒนาหลัก (~97% ของ commit)"),
    summary: L(
      "The standard delivery toolchain behind the systems in this portfolio, defined as code: CI, quality and security gates, registry, GitOps deploys and observability.",
      "ชุดเครื่องมือส่งมอบมาตรฐานที่อยู่เบื้องหลังระบบใน portfolio นี้ นิยามเป็นโค้ด: CI, quality และ security gate, registry, GitOps deploy และ observability",
    ),
    problem: L(
      "Many applications and teams needed one consistent, secure and traceable way to build, scan, release and recover on on-prem Docker infrastructure.",
      "หลายแอปและหลายทีมต้องการวิธี build สแกน ปล่อย และกู้คืนระบบที่เป็นมาตรฐาน ปลอดภัย และตรวจสอบย้อนกลับได้ บนโครงสร้าง Docker ภายในองค์กร",
    ),
    solution: L(
      "Docker Compose stacks for edge (Traefik), management (Jenkins, SonarQube, Harbor, Portainer) and observability (Prometheus, Alertmanager, Grafana, Loki, Alloy) on segmented networks; a reusable Jenkins shared library; and project scaffolding scripts for one-step onboarding.",
      "Docker Compose stack สำหรับ edge (Traefik), management (Jenkins, SonarQube, Harbor, Portainer) และ observability (Prometheus, Alertmanager, Grafana, Loki, Alloy) บนเครือข่ายที่แยกส่วน, Jenkins shared library ที่ใช้ซ้ำได้ และสคริปต์สร้างโปรเจกต์ใหม่ในขั้นตอนเดียว",
    ),
    architecture: {
      style: L("Platform-as-code reference blueprint", "Reference blueprint แบบ platform-as-code"),
      points: [
        L("Build once, promote by digest — no mutable tags.", "Build ครั้งเดียว promote ตาม digest ไม่ใช้ tag ที่เปลี่ยนได้"),
        L("Trivy source and image scans with CycloneDX SBOM; SonarQube quality gates.", "Trivy สแกน source และ image พร้อม CycloneDX SBOM และ SonarQube quality gate"),
        L("Six isolated Docker networks; non-root, multi-stage images.", "แยก Docker network 6 วง และ image แบบ multi-stage ที่ไม่รันด้วย root"),
      ],
    },
    engineering: [
      L("Provisioned Grafana dashboards (platform health, golden signals) and Prometheus alert rules.", "Grafana dashboard ที่ตั้งค่าไว้ล่วงหน้า (สุขภาพแพลตฟอร์ม, golden signals) และกฎแจ้งเตือน Prometheus"),
      L("IaC validation scripts for Bash and PowerShell.", "สคริปต์ตรวจ IaC ทั้ง Bash และ PowerShell"),
    ],
    management: [
      L("4 ADRs, 7 runbooks (backup/restore, rollback, incident, upgrades) and 3 SOPs (onboarding, release promotion, hotfix).", "ADR 4 ฉบับ, runbook 7 ฉบับ (backup/restore, rollback, incident, upgrade) และ SOP 3 ฉบับ (onboarding, promote release, hotfix)"),
      L("In production: internal applications onboarded; Jenkins and SonarQube upgraded in place and patched through 2026.", "ใช้งานจริงแล้ว: นำระบบภายในขึ้นใช้งาน และอัปเกรด/แพตช์ Jenkins กับ SonarQube แบบ in-place ตลอดปี 2026"),
      L("A companion reference standard documents 10 ADRs, 3 tool comparisons, a 15-stage pipeline template and restore drills.", "มีมาตรฐานอ้างอิงคู่กันที่บันทึก ADR 10 ฉบับ, การเปรียบเทียบเครื่องมือ 3 ชุด, template pipeline 15 ขั้น และการซ้อมกู้คืนระบบ"),
      L("Adopted as the delivery baseline by the enterprise projects in this portfolio.", "ใช้เป็นมาตรฐานการส่งมอบของโปรเจกต์องค์กรใน portfolio นี้"),
    ],
    highlights: [
      L("Reusable Jenkins shared library", "Jenkins shared library ที่ใช้ซ้ำได้"),
      L("SBOM + immutable promotion", "SBOM + promote แบบ immutable"),
      L("Runbooks & SOPs for operations", "Runbook และ SOP สำหรับงานปฏิบัติการ"),
    ],
    stack: ["Docker", "Jenkins", "SonarQube", "Trivy", "Harbor", "Portainer", "Traefik", "Prometheus", "Grafana", "Loki", "Alloy"],
  },
  {
    slug: "data-lakehouse",
    tier: 1,
    domain: "platform",
    title: L("Enterprise Data Lakehouse on ClickHouse", "Enterprise Data Lakehouse บน ClickHouse"),
    context: L("Enterprise data platform team", "ทีมแพลตฟอร์มข้อมูลองค์กร"),
    period: { from: "2026-09", to: "2026-11" },
    role: L("Architect & lead developer (~98% of commits)", "สถาปนิกระบบและนักพัฒนาหลัก (~98% ของ commit)"),
    summary: L(
      "Medallion lakehouse with S3 cold tiering, dbt models, ingestion connectors, streaming, a serving API and a governed BI layer.",
      "Lakehouse แบบ medallion พร้อม cold tier บน S3, dbt model, connector นำเข้าข้อมูล, streaming, serving API และชั้น BI ที่มีการกำกับ",
    ),
    problem: L(
      "Operational data in several databases, files and APIs needed to be consolidated into governed layers for dashboards and APIs on-premises.",
      "ข้อมูลปฏิบัติการจากหลายฐานข้อมูล ไฟล์ และ API ต้องรวมเป็นชั้นข้อมูลที่มีการกำกับ สำหรับ dashboard และ API ภายในองค์กร",
    ),
    solution: L(
      "ClickHouse raw → core → mart → serving layers with S3 tiering and a three-node Keeper topology for production; dbt bronze/silver/gold models with tests; Python connectors and a Kafka path; FastAPI serving; Superset BI; data contracts, quality checks and FinOps query-cost analysis.",
      "ชั้น ClickHouse raw → core → mart → serving พร้อม tier บน S3 และ Keeper 3 node สำหรับ production, dbt model ระดับ bronze/silver/gold พร้อม test, connector Python และเส้นทาง Kafka, FastAPI สำหรับให้บริการข้อมูล, Superset BI, data contract, data quality และวิเคราะห์ต้นทุน query แบบ FinOps",
    ),
    architecture: {
      style: L("Lakehouse / medallion with separated storage and compute", "Lakehouse แบบ medallion แยก storage กับ compute"),
      points: [
        L("Hot local storage with cold S3-compatible tiering.", "Hot storage ในเครื่อง และ cold tier บน storage แบบ S3"),
        L("Semantic metrics layer and SQL guardrails for a governed text-to-SQL assistant.", "Semantic metrics layer และ SQL guardrail สำหรับผู้ช่วย text-to-SQL ที่มีการกำกับ"),
        L("Environment separation with preflight checks; digest-pinned images.", "แยก environment พร้อม preflight check และ image ที่ pin ด้วย digest"),
      ],
    },
    engineering: [
      L("CI validates every compose stack, ClickHouse config and hardcoded-secret scan; image publishing for UAT and production.", "CI ตรวจทุก compose stack, config ของ ClickHouse และสแกน secret ที่ hardcode พร้อม publish image สำหรับ UAT และ production"),
    ],
    management: [
      L("Pilot stage: validated on a single host; multi-host production deployment is documented as not yet ready.", "อยู่ในระยะ pilot: ทดสอบบนเครื่องเดียวแล้ว ส่วนการ deploy production แบบหลายเครื่องบันทึกไว้ว่ายังไม่พร้อม"),
      L("6 ADRs, 8 runbooks, a PoC acceptance plan and candid implementation-status notes.", "ADR 6 ฉบับ, runbook 8 ฉบับ, แผนตรวจรับ PoC และบันทึกสถานะการพัฒนาอย่างตรงไปตรงมา"),
    ],
    highlights: [
      L("ClickHouse + dbt medallion", "Medallion ด้วย ClickHouse + dbt"),
      L("Data contracts & quality", "Data contract และ data quality"),
      L("6 ADRs, 8 runbooks", "ADR 6 ฉบับ, runbook 8 ฉบับ"),
    ],
    stack: ["ClickHouse", "dbt", "Python", "FastAPI", "Kafka / Redpanda", "Superset", "MinIO / S3", "Prometheus", "Grafana", "GitHub Actions"],
  },
  {
    slug: "senic-cloud-accounting",
    tier: 1,
    domain: "saas",
    title: L("SENIC Cloud Accounting — Multi-tenant SaaS for Thai SMEs", "SENIC Cloud Accounting — ระบบบัญชีออนไลน์ multi-tenant สำหรับ SME ไทย"),
    context: L("Own product · Thai SMEs", "ผลิตภัณฑ์ของตัวเอง · SME ไทย"),
    period: { from: "2025-10", to: "present" },
    role: L("Founder, architect & lead developer (~83% of commits)", "ผู้ก่อตั้ง สถาปนิก และนักพัฒนาหลัก (~83% ของ commit)"),
    summary: L(
      "End-to-end accounting — sales/AR, purchasing/AP, inventory costing, general ledger, banking and Thai tax — for many companies on one platform.",
      "ระบบบัญชีครบวงจร ทั้งขาย/ลูกหนี้ ซื้อ/เจ้าหนี้ ต้นทุนสินค้าคงคลัง บัญชีแยกประเภท ธนาคาร และภาษีไทย สำหรับหลายบริษัทบนแพลตฟอร์มเดียว",
    ),
    problem: L(
      "Thai SMEs need one online system that carries documents through to ledger postings and stays compliant with Thai tax filing (VAT, withholding tax, Revenue Department files, e-Tax) — while many companies share the same platform safely.",
      "SME ไทยต้องการระบบออนไลน์เดียวที่พาเอกสารไปจนถึงการลงบัญชี และรองรับการยื่นภาษีไทย (VAT, ภาษีหัก ณ ที่จ่าย, ไฟล์กรมสรรพากร, e-Tax) โดยหลายบริษัทใช้แพลตฟอร์มเดียวกันได้อย่างปลอดภัย",
    ),
    solution: L(
      "A .NET 10 API with an Angular 20 SPA: sales, purchases, inventory (FIFO / weighted average, landed cost), a rules-based posting engine with accounting periods, bank import and reconciliation, Thai tax reports, an approvals engine, subscriptions and entitlements, plus a private integration API for the SENIC tenants platform.",
      "API บน .NET 10 คู่กับ Angular 20 SPA ครอบคลุมขาย ซื้อ สินค้าคงคลัง (FIFO / ถัวเฉลี่ย, landed cost), posting engine แบบ rule-based พร้อมงวดบัญชี, นำเข้าและกระทบยอดธนาคาร, รายงานภาษีไทย, approvals engine, subscription และสิทธิ์การใช้งาน และ API เชื่อมต่อแบบ private กับแพลตฟอร์ม tenant ของ SENIC",
    ),
    architecture: {
      style: L("Clean Architecture modular monolith (DDD, CQRS via MediatR) with shared-schema multi-tenancy", "Clean Architecture แบบ modular monolith (DDD, CQRS ด้วย MediatR) และ multi-tenancy แบบ shared schema"),
      points: [
        L("Tenant bound to a JWT claim and cross-checked against the request header; isolation guarded by negative and guardrail tests.", "ผูก tenant กับ claim ใน JWT และตรวจซ้ำกับ header ของ request พร้อม negative test และ guardrail test ป้องกันข้อมูลข้าม tenant"),
        L("Field-level AES-256-GCM encryption with an HMAC blind index for tax and national IDs (PDPA).", "เข้ารหัสระดับฟิลด์ด้วย AES-256-GCM พร้อม HMAC blind index สำหรับเลขผู้เสียภาษีและเลขบัตรประชาชน (PDPA)"),
        L("Integration API on a separate private port with hashed service keys and a peer allow-list.", "API เชื่อมต่อแยกบน private port ใช้ service key แบบ hash และ allow-list"),
        L("Idempotency, optimistic concurrency and feature flags for risky modules.", "Idempotency, optimistic concurrency และ feature flag สำหรับโมดูลที่มีความเสี่ยง"),
      ],
    },
    engineering: [
      L("~96 API controllers, ~240 EF Core migrations and 20 frontend feature modules.", "~96 API controller, ~240 EF Core migration และ 20 โมดูลฝั่ง frontend"),
      L("Per the project's sign-off report: ~12,600 passing backend tests (incl. PostgreSQL integration and a migration Up/Down/Up chain test) and ~4,000 frontend tests at ~84% statement coverage.", "ตามรายงาน sign-off ของโปรเจกต์: backend test ผ่าน ~12,600 รายการ (รวม integration บน PostgreSQL และ test migration Up/Down/Up) และ frontend test ~4,000 รายการ coverage ~84%"),
      L("71 architecture-guardrail test files, Playwright e2e and k6 load / stress / soak / multi-tenant scripts.", "Architecture guardrail test 71 ไฟล์, Playwright e2e และสคริปต์ k6 แบบ load / stress / soak / multi-tenant"),
      L("OpenTelemetry metrics, Prometheus alert rules with contract tests, Grafana dashboards; pre-deploy, scheduled and off-site backups.", "OpenTelemetry metrics, Prometheus alert rule พร้อม contract test, Grafana dashboard และ backup ก่อน deploy, ตามรอบ และนอกสถานที่"),
    ],
    management: [
      L("25 ADRs — including a reversal from Kubernetes/Helm to Portainer Compose to match sibling products and cut operating cost.", "ADR 25 ฉบับ รวมถึงการตัดสินใจถอยจาก Kubernetes/Helm มาใช้ Portainer Compose ให้ตรงกับผลิตภัณฑ์อื่นและลดต้นทุนการดูแล"),
      L("~97 pull requests; specialised AI agents (tenancy security auditor, Thai tax compliance, accounting correctness) review changes under the same gates.", "Pull request ~97 รายการ และใช้ AI agent เฉพาะทาง (ตรวจความปลอดภัย tenant, ภาษีไทย, ความถูกต้องทางบัญชี) review งานภายใต้ gate เดียวกัน"),
      L("Pilot stage: release, rollout and DR runbooks are in place; e-Tax provider integration and legal sign-off are pending.", "อยู่ในระยะ pilot: มี runbook สำหรับ release, rollout และ DR แล้ว ส่วนการเชื่อม e-Tax provider จริงและการรับรองด้านกฎหมายยังรอดำเนินการ"),
    ],
    highlights: [
      L("~12,600 backend + ~4,000 frontend tests", "Test backend ~12,600 + frontend ~4,000 รายการ"),
      L("Field-level PII encryption", "เข้ารหัสข้อมูลส่วนบุคคลระดับฟิลด์"),
      L("25 architecture decision records", "บันทึกการตัดสินใจเชิงสถาปัตยกรรม 25 ฉบับ"),
    ],
    stack: [".NET 10", "MediatR", "EF Core", "PostgreSQL 16", "Redis", "Hangfire", "Angular 20", "NgRx", "OpenTelemetry", "Playwright", "k6", "GitHub Actions"],
  },
  {
    slug: "senic-billing",
    tier: 1,
    domain: "saas",
    title: L("SENIC Billing — Thai Tax-document SaaS", "SENIC Billing — SaaS ออกเอกสารภาษีสำหรับ SME ไทย"),
    context: L("Own product · Thai SMEs", "ผลิตภัณฑ์ของตัวเอง · SME ไทย"),
    period: { from: "2026-05", to: "present" },
    role: L("Founder, architect & developer", "ผู้ก่อตั้ง สถาปนิก และนักพัฒนา"),
    summary: L(
      "Multi-tenant SaaS for quotations, tax invoices, receipts and delivery notes with VAT rules, e-Tax XML, payments and stock deduction.",
      "SaaS แบบ multi-tenant สำหรับใบเสนอราคา ใบกำกับภาษี ใบเสร็จ และใบส่งของ รองรับกฎ VAT, e-Tax XML, การชำระเงิน และตัดสต็อก",
    ),
    problem: L(
      "Thai SMEs need compliant documents (VAT inclusive/exclusive, customer branches, sales-tax reports, e-Tax) and simple stock control at an affordable price.",
      "SME ไทยต้องการเอกสารที่ถูกต้องตามกฎหมาย (VAT รวม/แยก, สาขาลูกค้า, รายงานภาษีขาย, e-Tax) และการคุมสต็อกที่ง่ายในราคาที่จ่ายไหว",
    ),
    solution: L(
      "Concurrency-safe document numbering, Thai-font PDFs, Excel tax reports, UN/CEFACT e-Tax XML signing, recurring invoices, public share links, PromptPay payments with webhooks, field-level audit, plans and quotas, and an AI assistant — with tenant and super-admin portals.",
      "เลขที่เอกสารที่ปลอดภัยต่อการทำงานพร้อมกัน, PDF ฟอนต์ไทย, รายงานภาษีเป็น Excel, ลงนาม e-Tax XML ตาม UN/CEFACT, ใบแจ้งหนี้แบบประจำ, ลิงก์แชร์สาธารณะ, ชำระเงิน PromptPay ผ่าน webhook, audit ระดับฟิลด์, แพ็กเกจและโควตา และผู้ช่วย AI พร้อม portal ของ tenant และ super admin",
    ),
    architecture: {
      style: L("Clean Architecture monolith with row-level multi-tenancy", "Clean Architecture monolith แบบ multi-tenant ระดับแถว"),
      points: [
        L("Contract-first integration with a central tenants/billing control plane, checked in CI.", "เชื่อมกับ control plane กลางของ tenant/billing แบบ contract-first และตรวจใน CI"),
        L("EF Core audit interceptor and optimistic concurrency for numbering; decimal(18,4) money.", "EF Core audit interceptor และ optimistic concurrency สำหรับเลขเอกสาร ใช้ decimal(18,4) กับจำนวนเงิน"),
      ],
    },
    engineering: [
      L("~310 automated tests including security tests on PostgreSQL; 43 immutable migrations.", "~310 test อัตโนมัติรวม security test บน PostgreSQL และ migration 43 รายการที่ห้ามแก้ไข"),
      L("GitHub Actions → GHCR → Portainer with migration-immutability and contract checks.", "GitHub Actions → GHCR → Portainer พร้อมตรวจว่า migration ไม่ถูกแก้และตรวจ contract"),
    ],
    management: [
      L("49 merged PRs; ~24 specialised AI agents (VAT auditor, tenant-isolation auditor, release-readiness checker).", "Merge PR 49 ครั้ง ใช้ AI agent เฉพาะทาง ~24 ตัว (ตรวจ VAT, ตรวจการแยก tenant, ตรวจความพร้อม release)"),
    ],
    highlights: [
      L("Thai VAT & e-Tax compliant", "รองรับ VAT และ e-Tax ไทย"),
      L("PromptPay payments", "ชำระเงินผ่าน PromptPay"),
      L("~310 automated tests", "~310 test อัตโนมัติ"),
    ],
    stack: [".NET 10", "EF Core", "PostgreSQL 16", "SignalR", "QuestPDF", "React 19", "MinIO", "Omise", "Gemini", "GitHub Actions", "Portainer"],
    publicUrl: "https://github.com/picthaisky/senic-billing-next",
  },
  {
    slug: "senic-pos",
    tier: 1,
    domain: "saas",
    title: L("SENIC POS — Offline-first POS SaaS", "SENIC POS — ระบบ POS SaaS ที่ทำงานออฟไลน์ได้"),
    context: L("Own product · shops & restaurants", "ผลิตภัณฑ์ของตัวเอง · ร้านค้าและร้านอาหาร"),
    period: { from: "2025-10", to: "present" },
    role: L("Founder, architect & developer", "ผู้ก่อตั้ง สถาปนิก และนักพัฒนา"),
    summary: L(
      "Subscription POS that keeps selling offline, with inventory, loyalty, analytics and entitlements from a central SaaS control plane.",
      "POS แบบ subscription ที่ขายต่อได้แม้ออฟไลน์ มีสต็อก สะสมแต้ม วิเคราะห์ยอดขาย และสิทธิ์การใช้งานจาก control plane กลาง",
    ),
    problem: L(
      "Small shops need affordable POS that does not stop when the internet drops, with each shop's data strictly isolated.",
      "ร้านเล็กต้องการ POS ราคาเข้าถึงได้ ที่ไม่หยุดเมื่ออินเทอร์เน็ตหลุด และแยกข้อมูลแต่ละร้านอย่างเด็ดขาด",
    ),
    solution: L(
      "Barcode checkout with duplicate-bill protection, sales queued in IndexedDB and synced later, low-stock alerts, loyalty points, PDF receipts, Excel export, shop-code sign-in and read-only provider support access.",
      "ขายด้วยบาร์โค้ดพร้อมป้องกันบิลซ้ำ, คิวการขายใน IndexedDB แล้ว sync ภายหลัง, แจ้งเตือนสต็อกต่ำ, สะสมแต้ม, ใบเสร็จ PDF, export Excel, เข้าระบบด้วยรหัสร้าน และสิทธิ์ support แบบอ่านอย่างเดียว",
    ),
    architecture: {
      style: L("Clean Architecture + Repository pattern; offline-first PWA client", "Clean Architecture + Repository pattern และ PWA แบบ offline-first"),
      points: [
        L("Tenant from token enforced by EF Core global query filters.", "ใช้ tenant จาก token และบังคับด้วย EF Core global query filter"),
        L("Idempotent bill submission for safe offline sync.", "ส่งบิลแบบ idempotent เพื่อ sync ออฟไลน์อย่างปลอดภัย"),
        L("Versioned OpenAPI contract with the control plane, checked in CI.", "OpenAPI contract แบบมีเวอร์ชันกับ control plane และตรวจใน CI"),
      ],
    },
    engineering: [
      L("~344 tests including API integration on real PostgreSQL via Testcontainers; tenant-isolation tests.", "~344 test รวม API integration บน PostgreSQL จริงผ่าน Testcontainers และ test การแยก tenant"),
      L("Deployable via Portainer CI/CD or Kubernetes manifests; smoke and load-test scripts.", "Deploy ได้ทั้ง Portainer CI/CD และ Kubernetes manifest พร้อมสคริปต์ smoke และ load test"),
    ],
    management: [
      L("Started from AI master prompts and coding-agent PRs, then evolved through reviewed feature branches.", "เริ่มจาก AI master prompt และ PR จาก coding agent แล้วพัฒนาต่อผ่าน feature branch ที่ review แล้ว"),
    ],
    highlights: [
      L("Sells offline, syncs safely", "ขายได้ออฟไลน์ และ sync อย่างปลอดภัย"),
      L("Strict tenant isolation", "แยก tenant อย่างเข้มงวด"),
      L("~344 automated tests", "~344 test อัตโนมัติ"),
    ],
    stack: [".NET 10", "EF Core", "PostgreSQL", "React 19", "PWA / IndexedDB", "TanStack Query", "Testcontainers", "Kubernetes", "GitHub Actions"],
    publicUrl: "https://github.com/picthaisky/senic-pos-saas-system",
  },
  {
    slug: "construction-project-control",
    tier: 1,
    domain: "saas",
    title: L("Construction Project Control (CPM & EVM)", "ระบบควบคุมโครงการก่อสร้าง (CPM และ EVM)"),
    context: L("Own product · construction firms", "ผลิตภัณฑ์ของตัวเอง · บริษัทก่อสร้าง"),
    period: { from: "2026-07", to: "2026-08" },
    role: L("Architect & developer, orchestrating an AI agent team", "สถาปนิกและนักพัฒนา ควบคุมทีม AI agent"),
    summary: L(
      "Multi-tenant scheduling and cost control: WBS, Gantt/CPM, earned value, S-curve, cash flow, payment certificates and variation orders.",
      "ระบบ multi-tenant ควบคุมแผนงานและต้นทุน: WBS, Gantt/CPM, earned value, S-curve, กระแสเงินสด, หนังสือรับรองการจ่ายเงิน และงานเปลี่ยนแปลง",
    ),
    problem: L(
      "Construction firms juggle spreadsheets and desktop schedulers for schedule, cost, progress, payments and extension-of-time evidence.",
      "บริษัทก่อสร้างใช้ spreadsheet และโปรแกรมวางแผน desktop หลายตัว เพื่อคุมแผนงาน ต้นทุน ความก้าวหน้า การจ่ายเงิน และหลักฐานขยายเวลา",
    ),
    solution: L(
      "CPM engine, EVM period snapshots, payment certificates with approvals and ledger, variation orders, weather log and EOT evaluation, photo progress, and Primavera P6 / MS Project / Excel import — in an offline-first React PWA.",
      "CPM engine, snapshot EVM รายงวด, หนังสือรับรองการจ่ายเงินพร้อมการอนุมัติและบัญชี, งานเปลี่ยนแปลง, บันทึกสภาพอากาศและประเมิน EOT, รูปความก้าวหน้า และนำเข้า Primavera P6 / MS Project / Excel บน React PWA แบบ offline-first",
    ),
    architecture: {
      style: L("Clean Architecture + DDD modular monolith with CQRS", "Clean Architecture + DDD modular monolith ด้วย CQRS"),
      points: [
        L("Domain project with zero external dependencies (ADR).", "Domain project ไม่มี dependency ภายนอก (ADR)"),
        L("CPM and EVM engines verified with formula fixtures.", "CPM และ EVM engine ตรวจด้วย formula fixture"),
        L("Offline-first sync with IndexedDB, service worker and background sync.", "Sync แบบ offline-first ด้วย IndexedDB, service worker และ background sync"),
      ],
    },
    engineering: [
      L("~340 test files including SQL Server integration tests and Playwright performance/offline E2E.", "~340 test file รวม integration test กับ SQL Server และ Playwright E2E ด้านประสิทธิภาพ/ออฟไลน์"),
      L("CI with Trivy, Gitleaks, dependency audits and nightly k6 performance runs.", "CI พร้อม Trivy, Gitleaks, dependency audit และ k6 performance test ทุกคืน"),
    ],
    management: [
      L("12 documented sprints with QA and security-auditor gates per sprint (one recorded gate failure, fixed).", "12 sprint ที่มีเอกสาร พร้อมด่าน QA และ security audit ทุก sprint (มีครั้งหนึ่งไม่ผ่านและแก้ไขแล้ว)"),
    ],
    highlights: [
      L("CPM + EVM engines", "CPM + EVM engine"),
      L("Primavera P6 import", "นำเข้า Primavera P6"),
      L("Nightly performance tests", "Performance test ทุกคืน"),
    ],
    stack: [".NET 10", "MediatR", "EF Core", "SQL Server", "React 19", "PWA", "Playwright", "k6", "GitHub Actions", "Trivy"],
    publicUrl: "https://github.com/picthaisky/ECM-Planning-Project-Control",
  },
];
