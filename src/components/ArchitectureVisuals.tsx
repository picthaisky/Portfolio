import type { Locale, Localized } from "@/content/types";
import { t } from "@/lib/locale";

interface DiagramText {
  title: Localized;
  desc: Localized;
  caption: Localized;
}

const REF_META: DiagramText = {
  title: {
    en: "Enterprise Reference Architecture Diagram",
    th: "แผนภาพสถาปัตยกรรมอ้างอิงระดับองค์กร",
  },
  desc: {
    en: "Seven-layer architecture flow from Experience and Edge Gateway to Clean Architecture Application Services, AI Services, Integration and Data layers, underpinned by DevSecOps and Observability.",
    th: "การไหลของระบบทั้ง 7 ชั้น ตั้งแต่ส่วนติดต่อผู้ใช้และ API Gateway ไปยังบริการทางธุรกิจและบริการ AI เชื่อมต่อระบบภายนอกและคลังข้อมูล โดยมีแพลตฟอร์ม DevSecOps และ Observability รองรับด้านล่าง",
  },
  caption: {
    en: "End-to-end request, event and data flow across the seven reference layers.",
    th: "ภาพรวมการไหลของคำขอ เหตุการณ์ และข้อมูลครบวงจรทั้ง 7 ชั้นของสถาปัตยกรรมอ้างอิง",
  },
};

const PIPE_META: DiagramText = {
  title: {
    en: "DevSecOps Engineering & Delivery Pipeline Diagram",
    th: "แผนภาพกระบวนการวิศวกรรมและ DevSecOps Pipeline",
  },
  desc: {
    en: "Six-stage delivery pipeline from Spec and Pull Request through CI Tests, Security Gates, Immutable Build, UAT Verification, and Approval-Gated Production Release with continuous observability feedback.",
    th: "ขั้นตอนการส่งมอบซอฟต์แวร์ 6 ด่าน ตั้งแต่ Spec และ PR Review ผ่านการทดสอบอัตโนมัติ ด่านความปลอดภัย การสร้าง Image ครั้งเดียว ทดสอบ UAT จนถึงการอนุมัติขึ้น Production พร้อมวงจร Observability ย้อนกลับ",
  },
  caption: {
    en: "Build-once, promote-by-digest pipeline: every change passes automated tests and security gates before UAT and production.",
    th: "แนวทาง Build ครั้งเดียวแล้ว Promote ตาม Digest: ทุกการเปลี่ยนแปลงผ่านการทดสอบและด่านความปลอดภัยก่อนขึ้น UAT และ Production",
  },
};

const L = (en: string, th: string): Localized => ({ en, th });

/**
 * Interactive-quality, theme-aware SVG diagram of the 7-layer enterprise reference architecture.
 * Uses CSS variables from globals.css so light/dark mode and WCAG AA contrast stay consistent.
 */
export function ReferenceArchitectureDiagram({ locale }: { locale: Locale }) {
  const txt = (en: string, th: string) => t(L(en, th), locale);

  return (
    <figure className="mt-6 rounded-xl border border-border bg-surface p-4 sm:p-6">
      <div tabIndex={0} role="region" aria-labelledby="ref-arch-title" className="overflow-x-auto">
        <svg
          viewBox="0 0 920 560"
          role="img"
          aria-labelledby="ref-arch-title ref-arch-desc"
          className="h-auto w-full min-w-[680px] select-none"
        >
          <title id="ref-arch-title">{t(REF_META.title, locale)}</title>
          <desc id="ref-arch-desc">{t(REF_META.desc, locale)}</desc>

          <defs>
            <marker id="arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
            </marker>
            <marker id="arrow-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--muted)" />
            </marker>
          </defs>

          {/* Layer 1: Experience */}
          <rect x="20" y="16" width="880" height="74" rx="12" fill="var(--background)" stroke="var(--border)" strokeWidth="1.5" />
          <text x="38" y="40" fill="var(--accent)" fontSize="11" fontWeight="700" letterSpacing="0.06em">
            {txt("01 · EXPERIENCE", "01 · ส่วนติดต่อผู้ใช้")}
          </text>
          <text x="38" y="60" fill="var(--foreground)" fontSize="13.5" fontWeight="600">
            {txt("Web Apps, Offline-first PWAs & Mobile", "เว็บแอป, PWA แบบออฟไลน์ และอุปกรณ์พกพา")}
          </text>
          <text x="38" y="78" fill="var(--muted)" fontSize="11.5">
            React 19 · Angular 21 · TypeScript · Tailwind CSS · IndexedDB · SignalR (TH / EN)
          </text>

          {/* Arrow 1 -> 2 */}
          <line x1="460" y1="90" x2="460" y2="118" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow-accent)" />
          <text x="472" y="109" fill="var(--muted)" fontSize="10.5" fontFamily="var(--font-mono)">
            HTTPS / WSS · OpenAPI
          </text>

          {/* Layer 2: Edge & Identity */}
          <rect x="20" y="122" width="880" height="74" rx="12" fill="var(--background)" stroke="var(--border)" strokeWidth="1.5" />
          <text x="38" y="146" fill="var(--accent)" fontSize="11" fontWeight="700" letterSpacing="0.06em">
            {txt("02 · EDGE & IDENTITY", "02 · GATEWAY และการยืนยันตัวตน")}
          </text>
          <text x="38" y="166" fill="var(--foreground)" fontSize="13.5" fontWeight="600">
            {txt("Single Entry Point, Routing, Rate Limiting & Central Auth", "จุดเข้าเดียวสำหรับ Routing, Rate Limit และยืนยันตัวตนส่วนกลาง")}
          </text>
          <text x="38" y="184" fill="var(--muted)" fontSize="11.5">
            Traefik / Nginx · YARP API Gateway · JWT / MFA · Capability RBAC · LDAP / AD
          </text>

          {/* Arrow 2 -> 3 */}
          <line x1="330" y1="196" x2="330" y2="226" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow-accent)" />
          <text x="342" y="216" fill="var(--muted)" fontSize="10.5" fontFamily="var(--font-mono)">
            {txt("Authenticated commands & queries", "คำสั่งและคำขอที่ผ่านการยืนยันสิทธิ์")}
          </text>

          {/* Layer 3: Application Services (highlighted core) */}
          <rect x="20" y="230" width="580" height="106" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
          <text x="38" y="254" fill="var(--accent)" fontSize="11" fontWeight="700" letterSpacing="0.06em">
            {txt("03 · APPLICATION SERVICES (CLEAN ARCHITECTURE)", "03 · บริการทางธุรกิจ (CLEAN ARCHITECTURE)")}
          </text>
          <text x="38" y="275" fill="var(--foreground)" fontSize="13.5" fontWeight="600">
            {txt("Modular Monolith / Services · CQRS · Domain Events", "Modular Monolith / Services · CQRS · Domain Events")}
          </text>
          {/* Inner clean-arch pills */}
          <rect x="38" y="288" width="124" height="32" rx="7" fill="var(--surface)" stroke="var(--border)" />
          <text x="100" y="308" textAnchor="middle" fill="var(--foreground)" fontSize="11" fontWeight="600">
            API / Controllers
          </text>
          <rect x="172" y="288" width="136" height="32" rx="7" fill="var(--surface)" stroke="var(--border)" />
          <text x="240" y="308" textAnchor="middle" fill="var(--foreground)" fontSize="11" fontWeight="600">
            CQRS / MediatR
          </text>
          <rect x="318" y="288" width="126" height="32" rx="7" fill="var(--surface)" stroke="var(--border)" />
          <text x="381" y="308" textAnchor="middle" fill="var(--foreground)" fontSize="11" fontWeight="600">
            Domain Core
          </text>
          <rect x="454" y="288" width="128" height="32" rx="7" fill="var(--surface)" stroke="var(--border)" />
          <text x="518" y="308" textAnchor="middle" fill="var(--foreground)" fontSize="11" fontWeight="600">
            .NET 10 / Go / Py
          </text>

          {/* Bidirectional arrow 3 <-> 6 (AI) */}
          <line x1="600" y1="283" x2="634" y2="283" stroke="var(--accent)" strokeWidth="1.8" markerStart="url(#arrow-accent)" markerEnd="url(#arrow-accent)" />

          {/* Layer 6: AI Services */}
          <rect x="638" y="230" width="262" height="106" rx="12" fill="var(--background)" stroke="var(--border)" strokeWidth="1.5" />
          <text x="656" y="254" fill="var(--accent)" fontSize="11" fontWeight="700" letterSpacing="0.06em">
            {txt("06 · AI SERVICES", "06 · บริการ AI")}
          </text>
          <text x="656" y="275" fill="var(--foreground)" fontSize="13" fontWeight="600">
            {txt("Document AI & Agents", "AI อ่านเอกสารและ Agent")}
          </text>
          <text x="656" y="295" fill="var(--muted)" fontSize="11">
            LLM APIs · RAG / Vector Search
          </text>
          <text x="656" y="313" fill="var(--muted)" fontSize="11">
            LangGraph · OCR · Human-in-loop
          </text>

          {/* Arrows 3 -> 4 and 3 -> 5 */}
          <line x1="220" y1="336" x2="220" y2="366" stroke="var(--muted)" strokeWidth="1.6" markerEnd="url(#arrow-muted)" />
          <text x="230" y="356" fill="var(--muted)" fontSize="10.5" fontFamily="var(--font-mono)">
            Outbox / Events
          </text>
          <line x1="510" y1="336" x2="510" y2="366" stroke="var(--muted)" strokeWidth="1.6" markerEnd="url(#arrow-muted)" />
          <text x="520" y="356" fill="var(--muted)" fontSize="10.5" fontFamily="var(--font-mono)">
            EF Core / Dapper / Cache
          </text>

          {/* Layer 4: Integration & Messaging */}
          <rect x="20" y="370" width="430" height="84" rx="12" fill="var(--background)" stroke="var(--border)" strokeWidth="1.5" />
          <text x="38" y="394" fill="var(--accent)" fontSize="11" fontWeight="700" letterSpacing="0.06em">
            {txt("04 · INTEGRATION & MESSAGING", "04 · การเชื่อมต่อและ MESSAGING")}
          </text>
          <text x="38" y="415" fill="var(--foreground)" fontSize="13" fontWeight="600">
            {txt("ERP, Shop-floor & Payment Adapters", "เชื่อมต่อ SAP/ERP, เครื่องจักร และชำระเงิน")}
          </text>
          <text x="38" y="435" fill="var(--muted)" fontSize="11">
            SAP RFC / OData · RabbitMQ · Kafka · OPC UA · Webhooks · PromptPay
          </text>

          {/* Layer 5: Data & Analytics */}
          <rect x="470" y="370" width="430" height="84" rx="12" fill="var(--background)" stroke="var(--border)" strokeWidth="1.5" />
          <text x="488" y="394" fill="var(--accent)" fontSize="11" fontWeight="700" letterSpacing="0.06em">
            {txt("05 · DATA & ANALYTICS", "05 · ข้อมูลและการวิเคราะห์")}
          </text>
          <text x="488" y="415" fill="var(--foreground)" fontSize="13" fontWeight="600">
            {txt("OLTP Stores & Medallion Lakehouse", "ฐานข้อมูลธุรกรรม และ Lakehouse แบบ Medallion")}
          </text>
          <text x="488" y="435" fill="var(--muted)" fontSize="11">
            SQL Server · PostgreSQL · Redis · ClickHouse · dbt · Superset · MinIO/S3
          </text>

          {/* Layer 7: Platform & Delivery Foundation */}
          <rect x="20" y="472" width="880" height="72" rx="12" fill="var(--background)" stroke="var(--accent)" strokeDasharray="5 4" strokeWidth="1.5" />
          <text x="38" y="496" fill="var(--accent)" fontSize="11" fontWeight="700" letterSpacing="0.06em">
            {txt("07 · PLATFORM, DEVSECOPS & OBSERVABILITY", "07 · แพลตฟอร์ม DEVSECOPS และ OBSERVABILITY")}
          </text>
          <text x="38" y="516" fill="var(--foreground)" fontSize="12.5" fontWeight="600">
            {txt(
              "CI/CD & Security Gates · Immutable Containers · Tracing, Metrics & Logs",
              "CI/CD และด่านความปลอดภัย · Container แบบ Immutable · Trace, Metric และ Log ครบวงจร",
            )}
          </text>
          <text x="38" y="534" fill="var(--muted)" fontSize="11">
            Docker · Jenkins / GitHub Actions · SonarQube · Trivy / Gitleaks · Harbor · Portainer / K8s · OpenTelemetry · Prometheus / Grafana / Loki
          </text>
        </svg>
      </div>
      <figcaption className="mt-3 text-xs text-muted">{t(REF_META.caption, locale)}</figcaption>
    </figure>
  );
}

/**
 * Theme-aware SVG diagram of the 6-stage DevSecOps engineering & delivery pipeline.
 */
export function DeliveryPipelineDiagram({ locale }: { locale: Locale }) {
  const txt = (en: string, th: string) => t(L(en, th), locale);

  const stages = [
    {
      num: "01",
      title: txt("Plan & PR", "วางแผนและ PR"),
      line1: txt("Spec & ADR", "Spec และ ADR"),
      line2: txt("PR + AI Review", "PR + AI Review"),
      highlight: false,
    },
    {
      num: "02",
      title: txt("CI & Tests", "ทดสอบใน CI"),
      line1: txt("Unit & Contract", "Unit / Contract"),
      line2: txt("Testcontainers", "Testcontainers"),
      highlight: false,
    },
    {
      num: "03",
      title: txt("Security Gate", "ด่านความปลอดภัย"),
      line1: "SonarQube",
      line2: "Trivy · Gitleaks",
      highlight: true,
    },
    {
      num: "04",
      title: txt("Build Once", "Build ครั้งเดียว"),
      line1: txt("Immutable Image", "Image คงที่"),
      line2: "Harbor + SBOM",
      highlight: false,
    },
    {
      num: "05",
      title: txt("Verify UAT", "ตรวจรับ UAT"),
      line1: txt("E2E & Load Test", "E2E / Load Test"),
      line2: txt("Business Sign-off", "ผู้ใช้ตรวจรับ"),
      highlight: false,
    },
    {
      num: "06",
      title: txt("Prod Release", "ขึ้น Production"),
      line1: txt("Approval Gate", "อนุมัติก่อนปล่อย"),
      line2: txt("Promote / Rollback", "Promote / Rollback"),
      highlight: true,
    },
  ];

  return (
    <figure className="mt-6 rounded-xl border border-border bg-surface p-4 sm:p-6">
      <div tabIndex={0} role="region" aria-labelledby="pipe-title" className="overflow-x-auto">
        <svg
          viewBox="0 0 920 220"
          role="img"
          aria-labelledby="pipe-title pipe-desc"
          className="h-auto w-full min-w-[680px] select-none"
        >
          <title id="pipe-title">{t(PIPE_META.title, locale)}</title>
          <desc id="pipe-desc">{t(PIPE_META.desc, locale)}</desc>

          <defs>
            <marker id="pipe-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
            </marker>
          </defs>

          {stages.map((stage, i) => {
            const x = 16 + i * 150;
            return (
              <g key={stage.num}>
                <rect
                  x={x}
                  y={16}
                  width={132}
                  height={112}
                  rx={12}
                  fill={stage.highlight ? "var(--accent-soft)" : "var(--background)"}
                  stroke={stage.highlight ? "var(--accent)" : "var(--border)"}
                  strokeWidth={stage.highlight ? "1.8" : "1.4"}
                />
                <text x={x + 14} y={38} fill="var(--accent)" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)">
                  {stage.num}
                </text>
                <text x={x + 14} y={60} fill="var(--foreground)" fontSize="12.5" fontWeight="700">
                  {stage.title}
                </text>
                <text x={x + 14} y={84} fill={stage.highlight ? "var(--foreground)" : "var(--muted)"} fontSize="10.5">
                  {stage.line1}
                </text>
                <text x={x + 14} y={102} fill={stage.highlight ? "var(--foreground)" : "var(--muted)"} fontSize="10.5">
                  {stage.line2}
                </text>
                {i < stages.length - 1 && (
                  <line
                    x1={x + 132}
                    y1={72}
                    x2={x + 148}
                    y2={72}
                    stroke="var(--accent)"
                    strokeWidth="1.8"
                    markerEnd="url(#pipe-arrow)"
                  />
                )}
              </g>
            );
          })}

          {/* Feedback Loop from Prod back to Plan */}
          <path
            d="M 832 128 L 832 158 L 82 158 L 82 132"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.5"
            strokeDasharray="5 4"
            markerEnd="url(#pipe-arrow)"
          />
          <rect x="210" y="144" width="500" height="58" rx="10" fill="var(--background)" stroke="var(--border)" strokeWidth="1.4" />
          <text x="460" y="168" textAnchor="middle" fill="var(--accent)" fontSize="11" fontWeight="700" letterSpacing="0.04em">
            {txt("CONTINUOUS OBSERVABILITY & FEEDBACK LOOP", "วงจร OBSERVABILITY และการพัฒนาต่อเนื่อง")}
          </text>
          <text x="460" y="188" textAnchor="middle" fill="var(--muted)" fontSize="11">
            OpenTelemetry · Prometheus · Grafana · Loki · Alerts &amp; Post-mortem → {txt("Next Iteration", "รอบพัฒนาถัดไป")}
          </text>
        </svg>
      </div>
      <figcaption className="mt-3 text-xs text-muted">{t(PIPE_META.caption, locale)}</figcaption>
    </figure>
  );
}
