import Image from "next/image";
import Link from "next/link";
import { getDictionary } from "@/content/i18n";
import { documentPath, profile } from "@/content/profile";
import { domains } from "@/content/domains";
import { flagshipProjects, projectsByDomain } from "@/content/projects";
import { portfolioStats } from "@/content/stats";
import { deliveryProcess } from "@/content/approach";
import { assertLocale, href, L, t } from "@/lib/locale";
import { withBasePath } from "@/lib/site";
import { Container, Section, StatTile } from "@/components/ui";
import { ProjectCard } from "@/components/ProjectCard";

const FOCUS_PILLARS = [
  {
    code: "01",
    label: L("Enterprise Architecture & Full-Stack", "สถาปัตยกรรมองค์กรและ Full-Stack"),
    detail: ".NET 10 · Clean Architecture · React 19 · Angular 21",
  },
  {
    code: "02",
    label: L("Industrial, SAP & Supply Chain", "ระบบโรงงาน SAP และซัพพลายเชน"),
    detail: "MES · WCS · SAP RFC / ABAP · OPC UA",
  },
  {
    code: "03",
    label: L("AI Automation & Document Intelligence", "AI อัตโนมัติและอ่านเอกสารอัจฉริยะ"),
    detail: "LLM Extraction · RAG · LangGraph · Human-in-the-loop",
  },
  {
    code: "04",
    label: L("Self-Hosted DevSecOps Platform", "แพลตฟอร์ม DevSecOps แบบ Self-hosted"),
    detail: "Jenkins · SonarQube · Trivy · Harbor · Portainer",
  },
];

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = assertLocale((await params).locale);
  const dict = getDictionary(locale);
  const isTh = locale === "th";

  return (
    <>
      {/* Editorial Personal Portfolio Hero */}
      <section className="relative overflow-hidden border-b border-border bg-surface">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 15%, color-mix(in srgb, var(--accent) 14%, transparent) 0%, transparent 50%), linear-gradient(to right, color-mix(in srgb, var(--border) 45%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--border) 45%, transparent) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 44px 44px, 44px 44px",
          }}
        />
        <Container className="relative py-14 sm:py-20 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
            {/* Left: Personal Narrative & Actions */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3.5 py-1 text-xs font-semibold text-accent">
                <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                {isTh
                  ? "เปิดรับงานที่ปรึกษาสถาปัตยกรรมและพัฒนาระบบองค์กร"
                  : "Available for Architecture Consulting & Technical Leadership"}
              </div>

              <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-widest text-muted">
                {t(profile.name, locale)} · {dict.home.eyebrow}
              </p>

              <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
                {t(profile.tagline, locale)}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {t(profile.summary, locale)}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href={href(locale, "projects")}
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-on-accent shadow-sm transition hover:opacity-90"
                >
                  <span>{dict.home.ctaProjects}</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href={href(locale, "contact")}
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent"
                >
                  <span>{dict.home.ctaContact}</span>
                </Link>
                <a
                  href={withBasePath(documentPath("cv", locale))}
                  className="inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-semibold text-accent transition hover:bg-accent-soft"
                >
                  <span>{isTh ? "ดาวน์โหลด CV (PDF)" : "Download CV (PDF)"}</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>

              {/* Quick personal links */}
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-5 text-xs font-medium text-muted">
                <span>{isTh ? "ชลบุรี, ประเทศไทย · ทำงานระยะไกล / ออนไซต์" : "Chonburi, Thailand · Remote / On-site"}</span>
                <span aria-hidden="true" className="text-border">
                  ·
                </span>
                <a href="https://github.com/picthaisky" rel="noopener" className="text-foreground hover:text-accent hover:underline">
                  GitHub ↗
                </a>
                <a
                  href="https://www.linkedin.com/in/supachai-nilcha-142902138"
                  rel="noopener"
                  className="text-foreground hover:text-accent hover:underline"
                >
                  LinkedIn ↗
                </a>
                <a href={withBasePath(documentPath("resume", locale))} className="text-foreground hover:text-accent hover:underline">
                  Resume PDF ↓
                </a>
              </div>
            </div>

            {/* Right: Personal Profile & Capabilities Card */}
            <aside
              aria-label={isTh ? "สรุปความเชี่ยวชาญส่วนตัว" : "Personal profile snapshot"}
              className="rounded-2xl border border-border bg-background/95 p-6 shadow-lg backdrop-blur"
            >
              <div className="flex flex-col items-center border-b border-border pb-5 text-center">
                <div className="relative">
                  <Image
                    src={withBasePath("/images/profile.jpg")}
                    alt={`${t(profile.name, locale)} — ${t(profile.headline, locale)}`}
                    width={208}
                    height={208}
                    priority
                    className="h-44 w-44 rounded-full object-cover shadow-lg ring-2 ring-accent/40 sm:h-48 sm:w-48"
                  />
                </div>
                <p className="mt-4 text-lg font-bold tracking-tight text-foreground">{t(profile.name, locale)}</p>
                <p className="text-xs font-semibold text-accent">{t(profile.headline, locale)}</p>
                <p className="mt-0.5 text-xs text-muted">
                  {isTh ? "ประสบการณ์ด้านไอทีและซอฟต์แวร์ 12+ ปี" : "12+ Years in IT & Software Engineering"}
                </p>
              </div>

              <ul className="mt-5 space-y-3">
                {FOCUS_PILLARS.map((item) => (
                  <li key={item.code} className="rounded-xl border border-border bg-surface px-3.5 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-accent">{item.code}</span>
                      <span className="text-sm font-semibold text-foreground">{t(item.label, locale)}</span>
                    </div>
                    <p className="mt-0.5 pl-6 font-mono text-xs text-muted">{item.detail}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-border pt-4">
                <div className="rounded-xl bg-accent-soft px-3.5 py-2.5">
                  <p className="font-mono text-xl font-bold text-accent">{portfolioStats[0]?.value}</p>
                  <p className="text-xs font-medium text-foreground">
                    {isTh ? "ระบบที่วิเคราะห์" : "Systems built"}
                  </p>
                </div>
                <div className="rounded-xl bg-accent-soft px-3.5 py-2.5">
                  <p className="font-mono text-xl font-bold text-accent">{portfolioStats[1]?.value}</p>
                  <p className="text-xs font-medium text-foreground">
                    {isTh ? "Commit ในผลงาน" : "Project commits"}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <Section id="stats" eyebrow={isTh ? "หลักฐานเชิงตัวเลข" : "TRACK RECORD"} title={dict.home.statsTitle}>
        <dl className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {portfolioStats.map((s) => (
            <StatTile key={s.id} value={s.value} label={t(s.label, locale)} />
          ))}
        </dl>
      </Section>

      <Section
        id="flagship"
        eyebrow={isTh ? "ผลงานคัดสรร" : "SELECTED WORK"}
        title={dict.home.flagshipTitle}
        action={
          <Link href={href(locale, "projects")} className="text-sm font-semibold text-accent hover:underline">
            {dict.common.allProjects} →
          </Link>
        }
      >
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {flagshipProjects.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} locale={locale} dict={dict} />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="domains" eyebrow={isTh ? "ขอบเขตธุรกิจ" : "BUSINESS DOMAINS"} title={dict.home.domainsTitle}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {domains.map((d) => (
            <li
              key={d.id}
              className="group rounded-2xl border border-border bg-surface p-5 transition duration-200 hover:-translate-y-0.5 hover:border-accent"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-foreground">{t(d.name, locale)}</h3>
                <span className="shrink-0 rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-xs font-semibold text-accent">
                  {dict.projects.count(projectsByDomain(d.id).length)}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{t(d.description, locale)}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="approach"
        eyebrow={isTh ? "วิศวกรรมและการส่งมอบ" : "ENGINEERING METHODOLOGY"}
        title={dict.home.approachTitle}
        action={
          <Link href={href(locale, "architecture")} className="text-sm font-semibold text-accent hover:underline">
            {isTh ? "ดูแผนภาพสถาปัตยกรรม →" : "View architecture diagrams →"}
          </Link>
        }
      >
        <ol className="grid gap-4 md:grid-cols-3">
          {deliveryProcess.map((step, i) => (
            <li
              key={step.title.en}
              className="rounded-2xl border border-border bg-surface p-6 transition hover:border-accent"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft font-mono text-xs font-bold text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-bold text-foreground">{t(step.title, locale)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t(step.body, locale)}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Personal Portfolio Closing CTA */}
      <section aria-labelledby="cta-banner-h" className="border-t border-border bg-surface py-14 sm:py-20">
        <Container>
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-accent/30 bg-background p-8 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                {isTh ? "ร่วมงานกัน" : "LET'S BUILD TOGETHER"}
              </p>
              <h2 id="cta-banner-h" className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                {isTh
                  ? "พร้อมวางสถาปัตยกรรมและส่งมอบระบบที่ทีมของคุณดูแลต่อได้จริง"
                  : "Ready to architect and deliver systems your team can operate with confidence."}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {isTh
                  ? "พูดคุยเรื่องที่ปรึกษาสถาปัตยกรรม ปรับปรุงระบบเดิม หรือดาวน์โหลด CV, Resume และ Proposal ฉบับเต็ม"
                  : "Discuss architecture consulting, system modernization, or download my full CV, Resume and Proposal."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={href(locale, "contact")}
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-on-accent shadow-sm transition hover:opacity-90"
              >
                <span>{dict.home.ctaContact}</span>
                <span aria-hidden="true">→</span>
              </Link>
              <a
                href={withBasePath(documentPath("proposal", locale))}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent"
              >
                <span>{isTh ? "ดาวน์โหลด Proposal" : "Download Proposal"}</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
