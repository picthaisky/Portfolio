# Portfolio Analysis — Engineering & Development Management Summary

> สรุปผลการตรวจสอบโปรเจกต์ทั้งหมดใน GitHub ในมุม **Software Engineer** และ **Software Architect**
> ใช้เป็นแหล่งอ้างอิงของเนื้อหาในเว็บไซต์ portfolio, CV, Resume และ Proposal
>
> เอกสารนี้ผ่านการ anonymize แล้ว (ไม่มีชื่อลูกค้า/องค์กร, source code, schema, hostname ภายใน หรือชื่อบุคคล)
> และอยู่ใต้ `npm run check:content` เช่นเดียวกับเนื้อหาเว็บ

---

## 1. ขอบเขตและวิธีการ

| รายการ | ค่า |
|---|---|
| Repository ที่ตรวจ (หลังตัด fork ภายนอก/ซ้ำข้าม org) | 122 |
| วิเคราะห์เชิงลึก (README, manifest, โครงสร้าง, CI, Dockerfile, tests, `git log`) | 109 |
| Trivial / ตัวอย่าง / ฝึกหัด / fork ที่ไม่มีงานของเจ้าของ (นับแต่ไม่นำเสนอ) | 13 |
| ช่วงเวลาที่มี commit | 2022-04 → 2026-12 |
| Commit รวม (ระดับ repository) | 16,815 |
| Merge commit (สะท้อน PR/feature-branch flow) | 5,231 (~31%) |
| Repository ที่มีผู้ร่วมพัฒนามากกว่า 1 คน | 92 / 109 |

วิธีการ: แบ่งเป็น 9 กลุ่มโดเมน วิเคราะห์ตาม schema เดียวกัน (problem, solution, stack, architecture,
engineering, management, evidence) แล้วจัด tier:

- **Tier 1 — 19 case studies** แสดงแบบเต็ม (problem → solution → architecture diagram → key decisions → engineering → management)
- **Tier 2 — 48 รายการ** แสดงเป็น card ในหน้า Projects
- ที่เหลือ (ซ้ำ/variant/prototype ย่อย) รวมไว้ในสถิติเท่านั้น

> ตัวเลขบนเว็บไซต์ใช้ค่าที่ **de-duplicate และปัดลงแบบ conservative** (เช่น “102 systems”, “82 with CI/CD”)
> ส่วนตัวเลขในเอกสารนี้เป็นค่าระดับ repository ดิบ จึงอาจสูงกว่าเล็กน้อย

---

## 2. ภาพรวมผลงานตามโดเมน

| Domain | ระบบที่นำเสนอ |
|---|---|
| Manufacturing & MES | 7 |
| Supply Chain & Commerce | 9 |
| Quality, Risk & Compliance | 7 |
| People, KPI & Administration | 6 |
| Back-office Services | 9 |
| Integration & Shared Services | 9 |
| AI & Intelligent Automation | 7 |
| Platform, DevOps & Data | 6 |
| SaaS Products | 7 |
| **รวม** | **67** |

### Tier 1 — Case studies

| # | Case study | Domain | Role (ต้องยืนยัน) | Period |
|---|---|---|---|---|
| 1 | Enterprise Back-office Portal | People, KPI & Administration | Solution architect & tech lead · team of ~8 | 2024-09 – Present |
| 2 | Manufacturing Execution & Scheduling System (MES) | Manufacturing & MES | Solution architect & tech lead · team of ~6 | 2026-04 – Present |
| 3 | Real-time Factory Performance Monitor | Manufacturing & MES | Solution architect & tech lead · team of ~6 | 2026-07 – Present |
| 4 | Finished-goods Warehouse Control System | Supply Chain & Commerce | Solution architect & tech lead · team of ~6 | 2026-06 – Present |
| 5 | Export Shipping & Logistics Platform | Supply Chain & Commerce | Solution architect & tech lead · team of ~6 | 2026-01 – Present |
| 6 | Procurement Control Tower with ML Analytics | Supply Chain & Commerce | Solution architect & tech lead · team of ~6 | 2026-03 – Present |
| 7 | AI Tax-invoice Capture with Direct SAP Posting | AI & Intelligent Automation | Solution architect & tech lead · team of ~3 | 2026-11 – Present |
| 8 | Audit & CAPA Quality Management System | Quality, Risk & Compliance | Solution architect & tech lead · team of ~4 | 2025-12 – Present |
| 9 | Enterprise Risk Intelligence Platform | Quality, Risk & Compliance | Solution architect & tech lead · team of ~5 | 2026-05 – Present |
| 10 | Customer Claims & Complaints Platform | Quality, Risk & Compliance | Lead developer & architect · team of ~8 | 2024-05 – Present |
| 11 | Annual Performance Evaluation System | People, KPI & Administration | Solution architect & tech lead · team of ~6 | 2026-08 – Present |
| 12 | Engineering Team Lead Cockpit | People, KPI & Administration | Architect & lead developer (main contributor) | 2026-01 – Present |
| 13 | Centralized Secret & Configuration Platform | Platform, DevOps & Data | Architect & lead developer (~79% of commits) | 2026-10 – Present |
| 14 | Self-hosted DevSecOps Platform | Platform, DevOps & Data | Architect & lead developer (~97% of commits) | 2026-08 – Present |
| 15 | Enterprise Data Lakehouse on ClickHouse | Platform, DevOps & Data | Architect & lead developer (~98% of commits) | 2026-09 – 2026-11 |
| 16 | SENIC Cloud Accounting — Multi-tenant SaaS for Thai SMEs | SaaS Products | Founder, architect & lead developer (~83% of commits) | 2025-10 – Present |
| 17 | SENIC Billing — Thai Tax-document SaaS | SaaS Products | Founder, architect & developer | 2026-05 – Present |
| 18 | SENIC POS — Offline-first POS SaaS | SaaS Products | Founder, architect & developer | 2025-10 – Present |
| 19 | Construction Project Control (CPM & EVM) | SaaS Products | Architect & developer, orchestrating an AI agent team | 2026-07 – 2026-08 |

---

## 3. สรุปด้าน Software Engineering

### 3.1 ภาษาและเทคโนโลยีหลัก (จำนวน repository ที่ใช้)

| ภาษา | Repos | | ภาษา | Repos |
|---|---|---|---|---|
| C# / .NET | 76 | | Python | 22 |
| TypeScript | 57 | | Groovy (Jenkins) | 11 |
| SQL | 36 | | Go | 5 |
| JavaScript | 25 | | PowerShell / Bash | 16 |

- **Backend:** .NET 8–10, ASP.NET Core, EF Core, MediatR (CQRS), SignalR, MassTransit; Python FastAPI สำหรับงาน AI/ML; Go สำหรับ service ขนาดเล็ก
- **Frontend:** React 19 + TypeScript (TanStack Query, Zustand, Tailwind), Angular 21 สำหรับ portal ขนาดใหญ่, PWA/offline-first และ Capacitor สำหรับ handheld
- **Data & integration:** SQL Server, PostgreSQL, Redis, RabbitMQ, ClickHouse + dbt, MinIO/S3, SAP RFC / ABAP / OData
- **AI:** LLM document extraction, RAG, agentic workflow (LangGraph), OCR, XGBoost / scikit-learn

### 3.2 Engineering practices (จาก 109 repositories)

| Practice | Repos | สัดส่วน |
|---|---|---|
| มีเอกสารประกอบ (README / design docs / runbook) | 102 | 94% |
| Containerized (Docker / Compose) | 89 | 82% |
| มี CI/CD อัตโนมัติ (GitHub Actions / Jenkins) | 84 | 77% |
| มี automated tests | 75 | 69% |
| Unit test ด้วย xUnit (.NET) | 49 | 45% |
| SonarQube / SonarCloud quality gate | 35 | 32% |
| Image registry แบบ Harbor | 35 | 32% |
| Trivy image / dependency scan | 30 | 28% |
| Playwright (e2e) | 18 | 17% |
| Gitleaks secret scan / SBOM | 11 / 12 | 10–11% |

### 3.3 Architecture patterns ที่ใช้ซ้ำ

1. **Clean Architecture + CQRS (MediatR) แบบ modular monolith** — เป็นค่าเริ่มต้นของระบบ .NET ส่วนใหญ่;
   แยกเป็น microservice เมื่อมีเหตุผลด้าน scale หรือ ownership เท่านั้น
2. **Contract-first integration** — OpenAPI contract, API gateway (YARP), และ adapter แยกสำหรับ SAP/ERP (19+ ระบบเชื่อม SAP)
3. **Reliable messaging** — transactional outbox, idempotent consumer, RabbitMQ / MassTransit สำหรับงานข้ามระบบ
4. **Real-time operations** — SignalR / SSE สำหรับ dashboard โรงงาน, คลังสินค้า และการแจ้งเตือน
5. **Offline-first PWA** — สำหรับหน้างานและ handheld ที่เครือข่ายไม่เสถียร (WCS, POS)
6. **AI with human-in-the-loop** — LLM ดึงข้อมูลเอกสาร → คนตรวจ → simulate/post เข้า ERP พร้อม audit trail
7. **Multi-tenancy** — SaaS products ใช้ tenant isolation, subscription และ control plane กลาง

---

## 4. สรุปด้านการบริหารการพัฒนา (Development Management)

| ด้าน | หลักฐานที่พบ |
|---|---|
| **Team leadership** | 92/109 repos เป็นงานทีม; ประสานงานกับวิศวกร 30+ คน, ทีมต่อระบบ ~3–8 คน |
| **Branching & review** | merge commit ~31% ของทั้งหมด → feature-branch + pull request เป็น flow หลัก; conventional commits พบใน 32 repos |
| **Quality gates** | SonarQube, Trivy, Gitleaks, SBOM ใน pipeline; image immutable promote dev → UAT → prod ผ่าน Harbor |
| **Platform engineering** | สร้าง self-hosted DevSecOps platform, Jenkins shared library และ secret/config platform กลางให้ทีมใช้ร่วมกัน |
| **Documentation** | design docs, module specs, runbook และ decision record ใน repo หลัก; Thai/English |
| **AI-assisted delivery governance** | AGENTS.md / CLAUDE.md / agent skills ใน 20+ repos กำหนด Definition of Done, coding rules และ flow-by-flow backlog ให้ทั้งคนและ AI agent |
| **Delivery cadence** | กิจกรรมเร่งขึ้นชัดเจน: repo ที่เริ่มในปี 2025 = 33, ปี 2026 = 66 |

---

## 4.1 ผลการตรวจเพิ่มเติม: organization `senic-inc` และ platform/data repositories

ตรวจเชิงลึกรอบที่ 2 (ธ.ค. 2026) เน้น key decisions, ความพร้อมใช้งาน (maturity) และสัดส่วน commit ของเจ้าของ

| ระบบ | Maturity | สัดส่วน commit ของเจ้าของ | ผลต่อ portfolio |
|---|---|---|---|
| SENIC Cloud Accounting (SaaS บัญชี multi-tenant) | Pilot | ~83% (+ commit จาก AI agent ที่เจ้าของสั่งงาน) | เพิ่มเป็น case study ที่ 19 |
| ERP Containerization & Migration Kit (Odoo 17, งานลูกค้า) | Prototype (README ระบุว่ายังเป็นฉบับร่าง) | 100% | เพิ่มเป็น card (ไม่ระบุชื่อลูกค้า) |
| Self-hosted DevSecOps Platform | Production | ~97% | ปรับ period เป็น “ปัจจุบัน” และเพิ่มหลักฐานการใช้งานจริง |
| Centralized Secret & Configuration Platform | Pilot | ~79% (มีผู้ร่วมพัฒนา 1 โมดูล) | ระบุสัดส่วนและสถานะ pilot |
| Enterprise Data Lakehouse | Pilot (production หลายเครื่องยังไม่พร้อม) | ~98% | ระบุสถานะ pilot ตามจริง |
| Meeting Copilot | Pilot | ~60% | ปรับรายละเอียด card |
| CI/CD baseline, DevOps blueprint | Prototype / Pilot | 100% | คงเป็น card |
| Fork ของ open-source, repo ที่มีแค่ README | — | 0–100% | ไม่นำเสนอ (นับเป็น trivial) |

หมายเหตุด้านความถูกต้อง: ไม่นำ “acceptance report” ที่ลงนามโดย AI agent มาอ้างเป็นหลักฐาน production
และตัวเลข test ของ Cloud Accounting อ้างอิงจากเอกสาร sign-off ของโปรเจกต์เอง

---

## 5. จุดแข็ง และข้อควรปรับปรุง (Pragmatic review)

**จุดแข็ง**
- ครอบคลุม value chain ของโรงงานครบ: ผลิต → คลัง → ส่งออก → จัดซื้อ → คุณภาพ → HR/KPI → AI
- มาตรฐาน engineering สม่ำเสมอ: Clean Architecture, CI/CD, container, quality gate ในระบบส่วนใหญ่
- ทำ platform ให้ทีมใช้ (DevSecOps, secret management, lakehouse) ไม่ใช่เพียงสร้าง application

**ข้อควรปรับปรุง (แนะนำก่อนนำเสนอเชิงลึกกับลูกค้า)**
1. **Secrets ใน git history** — พบไฟล์ `.env`, appsettings หรือ token ถูก commit ในหลาย repository
   → rotate credential ทั้งหมดที่เกี่ยวข้อง, ลบออกจาก history (`git filter-repo`), เปิด Gitleaks pre-commit + CI ทุก repo
2. **Test coverage ไม่ทั่วถึง** — ~31% ของ repos ไม่มี automated test; ควรกำหนด minimum gate สำหรับ service ที่ขึ้น production
3. **Observability ยังตื้น** — OpenTelemetry / Prometheus / Grafana พบในไม่กี่ repo; ควรมี baseline (structured log + trace + SLO) ทุก service
4. **Kubernetes / IaC** — deployment ส่วนใหญ่เป็น Docker Compose / Portainer; ถ้าจะนำเสนองาน platform ระดับใหญ่ ควรมี IaC และ K8s reference
5. **Authorship** — หลาย repo ทีมมี commit ของสมาชิกทีมมากกว่าเจ้าของ; บทบาทในเว็บ/CV จึงเขียนเป็น “architect & tech lead” ซึ่งต้องยืนยันตามจริง

---

## 6. รายการที่ต้องยืนยันก่อนเผยแพร่

ไม่มี placeholder ค้างในเนื้อหาสาธารณะแล้ว (`npm run check:release` ผ่าน) แต่ข้อมูลต่อไปนี้มาจากหลักฐานบน GitHub และ portfolio เดิม จึงควรให้เจ้าของยืนยัน:

| รายการ | ที่อยู่ | หมายเหตุ |
|---|---|---|
| LinkedIn, การศึกษา, ใบรับรอง | `src/content/profile.ts` | ยังไม่มีข้อมูล — ส่วนนี้ถูกซ่อนในเว็บและเอกสารจนกว่าจะเพิ่ม |
| เบอร์โทรศัพท์ | `src/content/profile.ts` | แสดงเฉพาะใน CV / Resume / Proposal ไม่แสดงใน HTML ของเว็บ (`showOnWebsite: false`) |
| ตำแหน่งและช่วงเวลาทำงาน | `src/content/profile.ts` | ตำแหน่งที่ Kings Pack ปรับเป็น "Full-Stack Software Developer" ตาม README เดิม; SENIC เริ่ม ต.ค. 2568 ตามโปรเจกต์ SENIC ที่เก่าที่สุดใน git (อาจเริ่มธุรกิจก่อนหน้านั้น) |
| บทบาท / ขนาดทีม / สัดส่วน commit | `src/content/projects.case-studies.ts` | สัดส่วน commit วัดจาก `git log`; "architect & tech lead" เป็นการตีความจากหลักฐาน |
| ราคา | `src/content/proposal.ts` | ระบุเฉพาะหลักการคิดราคา (fixed fee / milestone / retainer–day rate) ไม่ระบุจำนวนเงิน |
| การระบุชื่อนายจ้าง + บริบท "ผู้ผลิตบรรจุภัณฑ์พลาสติก" | Experience + case studies | สองข้อมูลนี้รวมกันทำให้ระบุตัวลูกค้าได้ — ตรวจกับ NDA / สัญญาจ้าง |
| `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_BASE_PATH` | build env | GitHub Pages workflow ตั้งค่าให้อัตโนมัติ; host อื่นต้องตั้งเอง |

Gate ก่อนเผยแพร่: `npm run verify && npm run test:e2e && npm run check:release`
