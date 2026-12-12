import type { CaseStudyDetails } from "./types";
import { L } from "@/lib/locale";

/**
 * Architect-level detail for each case study: key decisions (ADR-style) and a concept diagram.
 * Every decision is backed by code, ADRs or docs found in the repository analysis; component names are
 * generic so no internal system names, hosts or vendors' customer data are exposed.
 */
export const caseStudyDetails: Record<string, CaseStudyDetails> = {
  "enterprise-back-office-portal": {
    decisions: [
      {
        decision: L("One Angular shell with lazy-loaded modules behind a YARP API gateway", "Angular shell เดียวที่โหลดโมดูลแบบ lazy อยู่หลัง YARP API gateway"),
        rationale: L(
          "Users get one login, permission model, approval inbox and notification stream across ~23 modules, while each module still owns its pages and backend service.",
          "ผู้ใช้มี login, permission, กล่องอนุมัติ และการแจ้งเตือนชุดเดียวทั้ง ~23 โมดูล ขณะที่แต่ละโมดูลยังเป็นเจ้าของหน้าจอและ backend ของตัวเอง",
        ),
      },
      {
        decision: L("A canonical approval-status vocabulary with shared workflow contracts", "กำหนดคำสถานะการอนุมัติกลางและ workflow contract ร่วม"),
        rationale: L(
          "Each module maps its own states onto one vocabulary, so a single approval inbox works across systems without per-module screens.",
          "แต่ละโมดูล map สถานะของตัวเองเข้าคำกลางชุดเดียว ทำให้กล่องอนุมัติเดียวใช้ได้ทุกระบบโดยไม่ต้องทำหน้าจอแยก",
        ),
      },
      {
        decision: L("Async report jobs: SignalR push, back-off polling and a synchronous fallback", "งานรายงานแบบ async: SignalR push, polling แบบ back-off และ fallback แบบ synchronous"),
        rationale: L(
          "Long reports never block the UI and still complete when a real-time connection is unavailable.",
          "รายงานที่ใช้เวลานานไม่บล็อกหน้าจอ และยังได้ผลลัพธ์แม้การเชื่อมต่อ real-time ใช้ไม่ได้",
        ),
      },
    ],
    diagram: {
      clients: ["Employees (browser / PWA)", "Approvers (web push)"],
      edge: ["API gateway (YARP)", "Central identity (JWT + MFA)"],
      services: ["Angular shell · ~27 lazy modules", "~23 business APIs", "Real-time hubs (SignalR, chat)", "Report rendering service"],
      data: ["Per-service SQL Server databases", "IndexedDB offline queues"],
      external: ["SAP", "Document storage", "AI document reading"],
    },
  },
  "manufacturing-execution-system": {
    decisions: [
      {
        decision: L("Clean Architecture modular monolith with CQRS, enforced by architecture tests", "Clean Architecture แบบ modular monolith ใช้ CQRS และบังคับด้วย architecture test"),
        rationale: L(
          "Replacing a legacy desktop MES needs strong boundaries without the operating cost of microservices; tests — including a no-raw-SQL rule with an allow-list — stop the layering from eroding.",
          "การแทนที่ MES แบบ desktop เดิมต้องการขอบเขตที่ชัดโดยไม่แบกต้นทุนการดูแล microservices และใช้ test (รวมกฎห้าม raw SQL ยกเว้นที่อนุญาต) ป้องกันโครงสร้างเสื่อม",
        ),
      },
      {
        decision: L("Pre-computed summary tables refreshed by background jobs", "ตารางสรุปที่คำนวณล่วงหน้าด้วย background job"),
        rationale: L(
          "Shop-floor dashboards read fast pre-aggregated data instead of running heavy queries on transactional tables.",
          "Dashboard หน้างานอ่านข้อมูลสรุปที่เตรียมไว้ แทนการ query หนัก ๆ บนตารางธุรกรรม",
        ),
      },
      {
        decision: L("Retry and circuit breaker around SAP posting", "Retry และ circuit breaker รอบการ post เข้า SAP"),
        rationale: L(
          "An ERP outage must not cascade to the shop floor: failures are retried, isolated and traceable by correlation ID.",
          "ERP ล่มต้องไม่ลามถึงหน้างาน: ความผิดพลาดถูก retry แยกออก และตามรอยได้ด้วย correlation ID",
        ),
      },
    ],
    diagram: {
      clients: ["Shop-floor operators", "Planners & supervisors"],
      edge: ["Nginx", "API gateway", "Central identity (JWT)"],
      services: ["MES API (.NET, CQRS)", "Summary background jobs", "Real-time hub (SignalR)"],
      data: ["SQL Server (110+ migrations)", "Redis hybrid cache", "Object storage"],
      external: ["SAP (document posting)", "ERP data warehouse", "Warehouse & shipping systems"],
    },
  },
  "factory-performance-monitor": {
    decisions: [
      {
        decision: L("A BFF that calls the MES API with the signed-in user's token", "ใช้ BFF ที่เรียก MES API ด้วย token ของผู้ใช้ที่ login อยู่"),
        rationale: L(
          "Authorization stays in one place and no privileged shared service account is needed.",
          "การตรวจสิทธิ์อยู่ที่เดียว และไม่ต้องมี service account สิทธิ์สูงที่ใช้ร่วมกัน",
        ),
      },
      {
        decision: L("EF Core for commands, Dapper for reads, with Redis cache-aside", "EF Core สำหรับคำสั่งเขียน, Dapper สำหรับการอ่าน และ Redis แบบ cache-aside"),
        rationale: L(
          "Write paths stay domain-driven while dashboard reads over a columnstore star schema stay fast and cheap.",
          "ฝั่งเขียนยังเป็น domain-driven ส่วนการอ่าน dashboard บน star schema แบบ columnstore เร็วและประหยัด",
        ),
      },
      {
        decision: L("Contract and parity tests against legacy fixtures", "Contract test และ parity test เทียบกับข้อมูลชุดเดิม"),
        rationale: L("The rewrite proves it returns the same numbers as the system it replaces.", "พิสูจน์ได้ว่าระบบใหม่ให้ตัวเลขตรงกับระบบเดิมที่ถูกแทนที่"),
      },
    ],
    diagram: {
      clients: ["Executives", "Zone & line managers"],
      edge: ["BFF (JWT / session + CSRF)"],
      services: ["Factory monitor API", "Sales dashboard API", "ETL jobs", "Real-time push"],
      data: ["SQL Server star schema (columnstore)", "Redis"],
      external: ["MES API", "ERP reports", "Web Push"],
    },
  },
  "warehouse-control-system": {
    decisions: [
      {
        decision: L("Ports and adapters for SAP, MES and warehouse equipment", "ใช้ ports & adapters สำหรับ SAP, MES และอุปกรณ์ในคลัง"),
        rationale: L(
          "ERP and hardware adapters can be simulated in tests and replaced without touching the domain.",
          "Adapter ของ ERP และฮาร์ดแวร์จำลองใน test ได้ และเปลี่ยนได้โดยไม่แตะ domain",
        ),
      },
      {
        decision: L("A movement ledger as the audit trail for every batch and pallet", "ใช้ movement ledger เป็น audit trail ของทุก batch และ pallet"),
        rationale: L("Every stock change is recorded, so positions can be traced and reconciled with SAP and MES.", "ทุกการเปลี่ยนแปลงสต็อกถูกบันทึก จึงตามรอยและกระทบยอดกับ SAP และ MES ได้"),
      },
      {
        decision: L("One React PWA, packaged as an Android app for handheld scanners", "React PWA ชุดเดียว แพ็กเป็นแอป Android สำหรับเครื่องสแกนมือถือ"),
        rationale: L("A single codebase serves desks and scanners; thermal printing goes through a native plugin.", "โค้ดชุดเดียวใช้ทั้งบนโต๊ะและเครื่องสแกน และพิมพ์ฉลากผ่าน native plugin"),
      },
    ],
    diagram: {
      clients: ["Warehouse staff (Android handheld)", "Control-room dashboard"],
      edge: ["JWT authentication"],
      services: ["WCS API (.NET, CQRS)", "Real-time hub (SignalR)"],
      data: ["SQL Server", "Movement ledger"],
      external: ["SAP (RFC)", "MES", "Equipment adapters", "Thermal printers"],
    },
  },
  "export-shipping-platform": {
    decisions: [
      {
        decision: L("A parser factory per carrier, with prompt strategies per shipping line", "Parser factory แยกตามผู้ขนส่ง และ prompt strategy แยกตามสายเรือ"),
        rationale: L(
          "Every carrier formats bookings and invoices differently; new carriers are added without changing the core flow.",
          "ผู้ขนส่งแต่ละรายใช้รูปแบบ booking และ invoice ต่างกัน เพิ่มรายใหม่ได้โดยไม่แก้ flow หลัก",
        ),
      },
      {
        decision: L("Hosted background services for ERP, weighing and vessel-tracking sync", "Background service สำหรับ sync กับ ERP, ระบบชั่งน้ำหนัก และการติดตามเรือ"),
        rationale: L("External integrations run off the request path, with retries for resilience.", "งานเชื่อมต่อภายนอกไม่อยู่ในเส้นทาง request และมี retry รองรับความผิดพลาด"),
      },
    ],
    diagram: {
      clients: ["Export & logistics staff"],
      edge: ["JWT + RBAC (6 roles) via central identity"],
      services: ["Shipping API (.NET)", "AI document parsing", "Background sync workers", "Real-time hub"],
      data: ["SQL Server", "Redis", "Object storage"],
      external: ["SAP / ERP", "Weighing (MES)", "LLM API", "EDI providers", "Vessel tracking"],
    },
  },
  "procurement-control-tower": {
    decisions: [
      {
        decision: L("A vertical-slice CQRS monolith plus a separate Python ML service", "Monolith แบบ vertical slice ใช้ CQRS คู่กับ ML service แยกด้วย Python"),
        rationale: L(
          "Business workflows stay in .NET while supplier-risk, lead-time and spend models evolve independently in Python.",
          "Workflow ธุรกิจอยู่ใน .NET ส่วนโมเดลความเสี่ยงผู้ขาย lead time และค่าใช้จ่ายพัฒนาแยกได้อิสระใน Python",
        ),
      },
      {
        decision: L("App-managed permissions (ADR-013) and token-based public links for suppliers", "จัดการสิทธิ์ภายในแอป (ADR-013) และลิงก์สาธารณะแบบ token สำหรับผู้ขาย"),
        rationale: L("Suppliers act on their own records without accounts in the corporate directory.", "ผู้ขายจัดการรายการของตัวเองได้โดยไม่ต้องมีบัญชีในระบบองค์กร"),
      },
      {
        decision: L("Redis as the SignalR backplane", "ใช้ Redis เป็น backplane ของ SignalR"),
        rationale: L("Real-time updates keep working across scaled-out API instances.", "การอัปเดต real-time ยังทำงานเมื่อขยาย API หลาย instance"),
      },
    ],
    diagram: {
      clients: ["Buyers & approvers", "Suppliers (public token links)"],
      edge: ["JWT authentication"],
      services: ["Procurement API (.NET, CQRS)", "ML analytics service (Python)", "Notifications"],
      data: ["SQL Server", "Redis (cache + backplane)", "Object storage"],
      external: ["SAP (read-only PR / PO / GR)", "Email"],
    },
  },
  "ai-tax-invoice-capture": {
    decisions: [
      {
        decision: L("Gateways with test fakes for the AI provider and SAP", "Gateway สำหรับ AI provider และ SAP พร้อมตัวปลอมสำหรับ test"),
        rationale: L("The whole flow is testable without calling the LLM or SAP, and providers can be swapped.", "ทดสอบได้ทั้ง flow โดยไม่เรียก LLM หรือ SAP จริง และเปลี่ยน provider ได้"),
      },
      {
        decision: L("Human review, then SAP simulate → post → reverse through custom RFC function modules", "ให้คนตรวจก่อน แล้วจึง simulate → post → reverse เข้า SAP ผ่าน RFC function module ที่เขียนเอง"),
        rationale: L(
          "Nothing reaches the ledger without a person checking the extraction, and simulation catches posting errors first.",
          "ไม่มีรายการใดเข้าบัญชีโดยไม่ผ่านการตรวจของคน และการ simulate จับข้อผิดพลาดก่อน post จริง",
        ),
      },
      {
        decision: L("A background queue worker with optimistic concurrency", "Queue worker เบื้องหลัง พร้อม optimistic concurrency"),
        rationale: L("Long LLM calls run off the request path, and concurrent reviewers cannot overwrite each other.", "การเรียก LLM ที่ใช้เวลานานไม่บล็อก request และผู้ตรวจหลายคนไม่เขียนทับกัน"),
      },
    ],
    diagram: {
      clients: ["Accounting staff (back-office portal)"],
      edge: ["API gateway", "Company SSO (JWT)"],
      services: ["Invoice API (.NET, CQRS)", "Extraction worker"],
      data: ["SQL Server", "Object storage (scans)"],
      external: ["LLM API", "SAP FI (RFC)"],
    },
  },
  "audit-capa-qms": {
    decisions: [
      {
        decision: L("An explicit state machine for audit and CAPA status", "State machine ที่ชัดเจนสำหรับสถานะ audit และ CAPA"),
        rationale: L("Transitions are auditable and invalid jumps are rejected by design.", "การเปลี่ยนสถานะตรวจสอบย้อนหลังได้ และปฏิเสธการข้ามขั้นที่ไม่ถูกต้อง"),
      },
      {
        decision: L("Separate supplier authentication and portal", "แยกการยืนยันตัวตนและ portal สำหรับผู้ขาย"),
        rationale: L("Suppliers respond to NCRs without any access to internal accounts.", "ผู้ขายตอบ NCR ได้โดยไม่เข้าถึงบัญชีภายในองค์กร"),
      },
      {
        decision: L("Health checks for database, storage and migrations, plus rate limiting", "Health check ของฐานข้อมูล storage และ migration พร้อม rate limiting"),
        rationale: L("Deployments fail fast on missing dependencies, and the public supplier surface is protected.", "Deploy ล้มเร็วเมื่อ dependency ไม่พร้อม และป้องกันช่องทางที่เปิดให้ผู้ขาย"),
      },
    ],
    diagram: {
      clients: ["Auditors & quality staff", "Suppliers (portal)", "Executives"],
      edge: ["Nginx reverse proxy", "Central identity (JWT) / supplier auth"],
      services: ["QMS API (.NET)", "Reminder workers", "Real-time hubs (SignalR)"],
      data: ["SQL Server", "Object storage"],
      external: ["Email", "Web Push", "PDF service"],
    },
  },
  "enterprise-risk-intelligence": {
    decisions: [
      {
        decision: L("Spec-driven development with 36 ADRs and a contract-first OpenAPI", "พัฒนาแบบ spec-driven มี ADR 36 ฉบับ และ OpenAPI แบบ contract-first"),
        rationale: L("Replacing a legacy system safely: behaviour is specified and reviewed before code is written.", "แทนที่ระบบเดิมอย่างปลอดภัย: กำหนดและ review พฤติกรรมก่อนเขียนโค้ด"),
      },
      {
        decision: L("Fail-closed authorization with JWT schemes routed by issuer", "การตรวจสิทธิ์แบบ fail-closed และเลือก JWT scheme ตามผู้ออก token"),
        rationale: L(
          "Tokens from the system's own login and from the back-office portal both work, and any unknown case is denied.",
          "รองรับ token จาก login ของระบบเองและจาก back-office portal และปฏิเสธทุกกรณีที่ไม่รู้จัก",
        ),
      },
      {
        decision: L("An AI copilot covered by evaluation tests", "AI copilot ที่มี evaluation test"),
        rationale: L("LLM summaries and natural-language queries are checked like any other feature.", "สรุปและการถามด้วยภาษาธรรมชาติถูกตรวจด้วย test เหมือนฟีเจอร์อื่น"),
      },
    ],
    diagram: {
      clients: ["Risk owners", "Management"],
      edge: ["API gateway", "Issuer-routed JWT authentication"],
      services: ["Risk API (.NET, MediatR)", "AI copilot", "Legacy adapters"],
      data: ["SQL Server", "Object storage"],
      external: ["LLM API", "Email", "Web Push", "Back-office portal"],
    },
  },
  "claims-complaints-platform": {
    decisions: [
      {
        decision: L("Transactional outbox with MassTransit and RabbitMQ", "Transactional outbox ด้วย MassTransit และ RabbitMQ"),
        rationale: L("Events are published only when the database transaction commits — no lost or phantom notifications.", "ส่ง event เฉพาะเมื่อ transaction สำเร็จ ไม่มีการแจ้งเตือนหายหรือแจ้งผิด"),
      },
      {
        decision: L("Feature flags and additive-only API contract changes", "Feature flag และเปลี่ยน API contract แบบเพิ่มเท่านั้น"),
        rationale: L("Staged production rollout without breaking the portal or other consumers.", "ทยอยเปิดใช้บน production โดยไม่ทำให้ portal หรือผู้ใช้ API อื่นพัง"),
      },
      {
        decision: L("A SaveChanges interceptor as the workflow guard", "ใช้ SaveChanges interceptor เป็นตัวคุม workflow"),
        rationale: L("Workflow rules are enforced on every write path, not only in controllers.", "บังคับกฎ workflow ในทุกเส้นทางการเขียน ไม่ใช่แค่ใน controller"),
      },
    ],
    diagram: {
      clients: ["Customer-service staff (back-office portal)"],
      edge: ["API gateway (YARP)", "Central identity (JWT)"],
      services: ["Claims API (.NET)", "Outbox dispatcher", "AI case insights"],
      data: ["SQL Server", "RabbitMQ", "Object storage"],
      external: ["LLM API", "PDF service", "Directory & signature service"],
    },
  },
  "annual-performance-evaluation": {
    decisions: [
      {
        decision: L("Transactional outbox dispatched by a separate worker with leased batches and back-off", "Transactional outbox ที่ worker แยกดึงเป็นชุดแบบ lease พร้อม back-off"),
        rationale: L("Notifications and integrations stay reliable when downstream systems are slow.", "การแจ้งเตือนและการเชื่อมต่อยังเชื่อถือได้แม้ระบบปลายทางช้า"),
      },
      {
        decision: L("Capability-based RBAC recomputed on every login and token refresh", "RBAC แบบ capability คำนวณใหม่ทุกครั้งที่ login และ refresh token"),
        rationale: L("Supervisor rights follow the organisation hierarchy immediately, without manual role edits.", "สิทธิ์หัวหน้าเปลี่ยนตามโครงสร้างองค์กรทันทีโดยไม่ต้องแก้ role เอง"),
      },
      {
        decision: L("An adapter for the organisation data source (SQL view or HTTP)", "Adapter สำหรับแหล่งข้อมูลองค์กร (SQL view หรือ HTTP)"),
        rationale: L("The org source can change without touching evaluation logic.", "เปลี่ยนแหล่งข้อมูลองค์กรได้โดยไม่แตะ logic การประเมิน"),
      },
    ],
    diagram: {
      clients: ["Employees", "Supervisors", "HR"],
      edge: ["Central identity (verify / refresh / revoke)"],
      services: ["Evaluation API (.NET)", "Outbox worker", "Database migrator"],
      data: ["SQL Server (audit trail, outbox)", "Object storage"],
      external: ["Organisation directory", "OpenTelemetry collector", "Back-office portal"],
    },
  },
  "engineering-team-cockpit": {
    decisions: [
      {
        decision: L("A controller-based modular monolith with architecture tests on dependency direction", "Modular monolith แบบ controller พร้อม architecture test คุมทิศทาง dependency"),
        rationale: L("One deployable for a small team, with module boundaries kept honest by tests.", "Deploy เป็นชิ้นเดียวสำหรับทีมเล็ก และใช้ test รักษาขอบเขตของโมดูล"),
      },
      {
        decision: L("Team-based roles and permissions (v2, recorded as an ADR)", "Role และ permission ตามทีม (v2 บันทึกเป็น ADR)"),
        rationale: L("Permissions are scoped to teams instead of global roles.", "สิทธิ์ผูกกับทีม แทนการใช้ role ระดับทั้งระบบ"),
      },
      {
        decision: L("Per-page error boundaries with a client-side error ring buffer", "Error boundary ต่อหน้า และ ring buffer เก็บ error ฝั่ง client"),
        rationale: L("A failing widget never blanks the whole cockpit, and errors are captured for diagnosis.", "Widget ที่พังไม่ทำให้ทั้งหน้าว่าง และเก็บ error ไว้วิเคราะห์"),
      },
    ],
    diagram: {
      clients: ["Team leads", "Developers", "Managers"],
      edge: ["Central identity (JWT)"],
      services: ["Cockpit API (.NET)", "SLA & notification workers", "AI task-plan assessment"],
      data: ["SQL Server", "Object storage"],
      external: ["GitHub (OAuth, webhooks)", "Jira", "GitLab", "LLM APIs"],
    },
  },
  "secret-config-platform": {
    decisions: [
      {
        decision: L("Envelope encryption: per-application AES-256-GCM data keys wrapped by a master key in Vault Transit", "Envelope encryption: data key AES-256-GCM ต่อแอป ห่อด้วย master key ใน Vault Transit"),
        rationale: L(
          "The master key never sits in the database, data keys rotate without re-keying everything, and the KMS is swappable.",
          "Master key ไม่อยู่ในฐานข้อมูล หมุน data key ได้โดยไม่ต้องเข้ารหัสใหม่ทั้งหมด และเปลี่ยน KMS ได้",
        ),
      },
      {
        decision: L("SDKs pull with conditional GET, hot-reload over SSE and keep an encrypted offline snapshot", "SDK ดึงค่าด้วย conditional GET, reload ผ่าน SSE และเก็บ snapshot เข้ารหัสไว้ใช้ออฟไลน์"),
        rationale: L("Services still boot during a platform outage, so it never becomes a single point of failure.", "บริการยัง boot ได้แม้แพลตฟอร์มล่ม จึงไม่เป็น single point of failure"),
      },
    ],
    diagram: {
      clients: ["Admin console (4 roles)", "Services via .NET / Node / Python SDKs", "CLI & CI pipelines"],
      edge: ["Nginx", "Session & scoped machine tokens"],
      services: ["Config & secret API (rotation, leases, promotion, webhooks, SSE)", "Database migrator"],
      data: ["PostgreSQL (encrypted secrets, partitioned audit log)", "In-memory cache", "Encrypted client snapshot"],
      external: ["Vault Transit (master key)", "Webhook subscribers", "Container registry", "Portainer"],
    },
  },
  "devsecops-platform": {
    decisions: [
      {
        decision: L("Immutable promotion: build once, promote the same digest DEV → UAT → PROD", "Promote แบบ immutable: build ครั้งเดียว ใช้ digest เดิมจาก DEV → UAT → PROD"),
        rationale: L(
          "No environment drift, full provenance and deterministic rollback; mutable tags are forbidden in UAT and production.",
          "ไม่มีความต่างระหว่าง environment ตามรอยที่มาได้ครบ และ rollback แน่นอน โดยห้ามใช้ tag ที่เปลี่ยนได้ใน UAT และ production",
        ),
      },
      {
        decision: L("Docker Compose with Portainer GitOps as the baseline; Swarm only as a gated HA option", "ใช้ Docker Compose กับ Portainer GitOps เป็นฐาน และใช้ Swarm เฉพาะกรณี HA ที่ผ่านเงื่อนไข"),
        rationale: L("Low operational complexity at current scale, with a documented path to multi-node HA.", "ความซับซ้อนการดูแลต่ำเหมาะกับขนาดปัจจุบัน และมีเส้นทางสู่ HA หลายเครื่องที่บันทึกไว้"),
      },
      {
        decision: L("One Jenkins shared library for every application pipeline; Grafana Alloy as the telemetry collector", "Jenkins shared library เดียวสำหรับทุก pipeline และใช้ Grafana Alloy เก็บ telemetry"),
        rationale: L("Many teams reuse one gated pipeline, and telemetry is ready for OpenTelemetry tracing.", "หลายทีมใช้ pipeline ที่มี gate ชุดเดียวกัน และ telemetry พร้อมสำหรับ OpenTelemetry tracing"),
      },
    ],
    diagram: {
      clients: ["Developers & reviewers", "Platform operators"],
      edge: ["Traefik (TLS ingress)"],
      services: ["Jenkins + isolated agents (shared library)", "SonarQube quality gate", "Trivy + SBOM", "Portainer GitOps stacks"],
      data: ["Harbor registry", "PostgreSQL", "Prometheus", "Loki", "Git (desired state)"],
      external: ["GitHub (protected branches)"],
    },
  },
  "data-lakehouse": {
    decisions: [
      {
        decision: L("Separate storage from compute: object storage for landing and archive, local NVMe for hot data", "แยก storage จาก compute: object storage สำหรับ landing และ archive, NVMe ในเครื่องสำหรับข้อมูลร้อน"),
        rationale: L(
          "Storage growth is not tied to compute cost, and Parquet keeps the lake open to Spark, Trino and DuckDB; Iceberg is deferred to phase 2.",
          "การเติบโตของ storage ไม่ผูกกับต้นทุน compute และ Parquet ทำให้ใช้กับ Spark, Trino, DuckDB ได้ ส่วน Iceberg เลื่อนไประยะที่ 2",
        ),
      },
      {
        decision: L("Docker Compose via Portainer instead of Kubernetes for the first phase", "ใช้ Docker Compose ผ่าน Portainer แทน Kubernetes ในระยะแรก"),
        rationale: L("Lower operating overhead, bare-metal disk performance and Git-traceable configuration.", "ภาระการดูแลต่ำกว่า ได้ประสิทธิภาพดิสก์เต็มที่ และตามรอย config ผ่าน Git ได้"),
      },
      {
        decision: L("BI reads only governed mart and serving datasets", "BI อ่านได้เฉพาะชุดข้อมูล mart และ serving ที่ผ่านการกำกับ"),
        rationale: L("Self-hosted BI reduces licence cost without exposing raw or core layers to business users.", "BI แบบ self-hosted ลดค่า license โดยไม่เปิดชั้นข้อมูล raw หรือ core ให้ผู้ใช้ธุรกิจ"),
      },
    ],
    diagram: {
      clients: ["Business users (BI)", "Analysts", "Applications (serving API)"],
      edge: ["BI authentication", "Serving API (FastAPI)"],
      services: ["Ingestion connectors", "Streaming (Redpanda)", "dbt transformations", "Data-quality & contracts", "Text-to-SQL with guardrails"],
      data: ["ClickHouse raw / core / mart / serving", "ClickHouse Keeper quorum", "Object storage (Parquet)"],
      external: ["Source databases (PostgreSQL, MySQL, SQL Server, MongoDB)", "REST APIs"],
    },
  },
  "senic-cloud-accounting": {
    decisions: [
      {
        decision: L("Explicit tenant filters in every handler, cross-checked at the edge (ADR-001)", "กรอง tenant อย่างชัดเจนในทุก handler และตรวจซ้ำที่ทางเข้า (ADR-001)"),
        rationale: L(
          "No migration cost for the existing code, compensated by a tenancy auditor on every change plus cross-tenant negative and guardrail tests; database row-level security is the documented fallback.",
          "ไม่ต้องย้ายโค้ดเดิม ชดเชยด้วยการตรวจ tenant ทุกการเปลี่ยนแปลง และ negative test / guardrail test ข้าม tenant โดยมี row-level security ของฐานข้อมูลเป็นทางเลือกสำรองที่บันทึกไว้",
        ),
      },
      {
        decision: L("Field-level AES-256-GCM encryption with an HMAC blind index (ADR-003)", "เข้ารหัสระดับฟิลด์ด้วย AES-256-GCM พร้อม HMAC blind index (ADR-003)"),
        rationale: L("Tax and national IDs are protected in dumps and backups (PDPA) while duplicate checks and search still work.", "ปกป้องเลขผู้เสียภาษีและเลขบัตรประชาชนใน dump และ backup (PDPA) โดยยังตรวจซ้ำและค้นหาได้"),
      },
      {
        decision: L("Portainer Compose as the only deployment target; Kubernetes, Helm and Terraform removed (ADR-016)", "ใช้ Portainer Compose เป็นเป้าหมาย deploy เดียว และถอด Kubernetes, Helm, Terraform ออก (ADR-016)"),
        rationale: L("Matches the sibling products, cuts operating cost, and fixed production running with development settings.", "ตรงกับผลิตภัณฑ์อื่น ลดต้นทุนการดูแล และแก้ปัญหา production ที่รันด้วยค่า development"),
      },
    ],
    diagram: {
      clients: ["SME users (Angular SPA)", "SENIC tenants platform (service-to-service)"],
      edge: ["Nginx", "JWT + tenant resolution", "Private integration port"],
      services: ["Accounting API (sales, purchases, inventory, ledger, banking, tax)", "Background jobs (Hangfire)", "Database migrator", "WebSocket real-time"],
      data: ["PostgreSQL 16 (shared schema)", "Redis", "Object storage (off-site backups)"],
      external: ["Thai Revenue Department formats / e-Tax", "SMTP", "OpenTelemetry · Prometheus · Grafana"],
    },
  },
  "senic-billing": {
    decisions: [
      {
        decision: L("Row-level multi-tenancy keyed by tenant ID", "Multi-tenancy ระดับแถวด้วย tenant ID"),
        rationale: L("All tenants share one schema, and every query is scoped by tenant in the data-access layer.", "ทุก tenant ใช้ schema เดียวกัน และทุก query ถูกจำกัดด้วย tenant ที่ชั้นเข้าถึงข้อมูล"),
      },
      {
        decision: L("Optimistic concurrency for document numbering and decimal(18,4) money", "Optimistic concurrency สำหรับเลขที่เอกสาร และเก็บเงินเป็น decimal(18,4)"),
        rationale: L("Tax-document numbers stay unique under concurrent issuing, and amounts are never rounded early.", "เลขที่เอกสารภาษีไม่ซ้ำแม้ออกพร้อมกัน และไม่ปัดเศษเงินก่อนเวลา"),
      },
      {
        decision: L("A versioned integration contract with the SENIC control plane", "Integration contract แบบมีเวอร์ชันกับ SENIC control plane"),
        rationale: L("Subscriptions and entitlements are managed once for every product.", "จัดการ subscription และสิทธิ์การใช้งานที่เดียวสำหรับทุกผลิตภัณฑ์"),
      },
    ],
    diagram: {
      clients: ["SME staff (web)", "Super-admin portal"],
      edge: ["JWT + role permissions"],
      services: ["Billing API (.NET)", "Recurring-invoice workers", "AI assistant", "Real-time hub"],
      data: ["PostgreSQL 16", "Object storage"],
      external: ["SENIC control plane", "Payment gateway", "Email", "LINE"],
    },
  },
  "senic-pos": {
    decisions: [
      {
        decision: L("Offline-first PWA: sales queued in IndexedDB, submitted idempotently", "PWA แบบ offline-first: คิวการขายใน IndexedDB และส่งแบบ idempotent"),
        rationale: L("Shops keep selling when the internet drops, and retries never create duplicate bills.", "ร้านขายต่อได้เมื่ออินเทอร์เน็ตหลุด และการส่งซ้ำไม่ทำให้เกิดบิลซ้ำ"),
      },
      {
        decision: L("Tenant from the access token, enforced by EF Core global query filters", "ใช้ tenant จาก access token และบังคับด้วย EF Core global query filter"),
        rationale: L("Isolation cannot be forgotten in a single query; it is applied to every read by default.", "ไม่มีทางลืมกรอง tenant ใน query ใด เพราะใช้กับทุกการอ่านโดยอัตโนมัติ"),
      },
    ],
    diagram: {
      clients: ["Cashiers (PWA, barcode)", "Shop owners"],
      edge: ["JWT + HttpOnly refresh cookie"],
      services: ["POS API (.NET)", "Idempotent sync endpoint"],
      data: ["PostgreSQL", "IndexedDB offline queue"],
      external: ["SENIC control plane", "Web Push"],
    },
  },
  "construction-project-control": {
    decisions: [
      {
        decision: L("A dependency-free domain project with CQRS, guarded by architecture tests (ADR)", "Domain project ที่ไม่มี dependency ใช้ CQRS และคุมด้วย architecture test (ADR)"),
        rationale: L("CPM and EVM formulas stay pure and are verified with formula fixtures.", "สูตร CPM และ EVM เป็น pure function และตรวจด้วยชุดข้อมูลสูตรมาตรฐาน"),
      },
      {
        decision: L("Offline-first SPA with sync", "SPA แบบ offline-first พร้อม sync"),
        rationale: L("Site teams record progress without reliable connectivity.", "ทีมหน้างานบันทึกความก้าวหน้าได้แม้สัญญาณไม่เสถียร"),
      },
      {
        decision: L("An AI agent team with defined roles and a security gate review every sprint", "ทีม AI agent ที่กำหนดบทบาท และมี security gate review ทุก sprint"),
        rationale: L("Delivery speed from agents without skipping review, tests or security checks.", "ได้ความเร็วจาก agent โดยไม่ข้ามการ review, test หรือการตรวจความปลอดภัย"),
      },
    ],
    diagram: {
      clients: ["Project managers", "Site engineers (offline PWA)", "Owners & consultants"],
      edge: ["JWT + approval policies"],
      services: ["Project-control API (.NET, CQRS)", "CPM engine", "EVM engine"],
      data: ["SQL Server (multi-tenant)", "Browser offline store"],
      external: ["Primavera P6 (.XER)", "MS Project (MSPDI)", "Excel"],
    },
  },
};

/** Throws when a case study has no details, so a missing entry fails the static build instead of rendering half a page. */
export function getCaseStudyDetails(slug: string): CaseStudyDetails {
  const details = caseStudyDetails[slug];
  if (!details) throw new Error(`Missing case-study details for "${slug}" in src/content/case-study-details.ts`);
  return details;
}
