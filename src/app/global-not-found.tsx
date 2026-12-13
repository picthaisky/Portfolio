import type { Metadata } from "next";
import Image from "next/image";
import { IBM_Plex_Sans_Thai, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { domainById } from "@/content/domains";
import { documentPath, profile } from "@/content/profile";
import { flagshipProjects } from "@/content/projects";
import { portfolioStats } from "@/content/stats";
import { faviconPath } from "@/lib/seo";
import { withBasePath } from "@/lib/site";

// Rendered for any unmatched URL, outside the [locale] layout, so it carries both languages itself.
const plexThai = IBM_Plex_Sans_Thai({
  variable: "--font-plex-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "404 — Page not found · ไม่พบหน้านี้",
  icons: { icon: faviconPath },
};

const CORE_STACK = [".NET 10", "React 19", "Angular 21", "SAP RFC", "AI / RAG", "DevSecOps"];

export default function GlobalNotFound() {
  const highlights = portfolioStats.slice(0, 4);
  const featured = flagshipProjects.slice(0, 3);

  return (
    <html lang="en" className={`${plexThai.variable} ${jetbrains.variable} h-full antialiased`}>
      <body className="relative flex min-h-full flex-col overflow-x-hidden bg-background font-sans text-foreground">
        {/* Soft ambient portfolio grid & glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 75% 8%, color-mix(in srgb, var(--accent) 16%, transparent) 0%, transparent 48%), linear-gradient(to right, color-mix(in srgb, var(--border) 45%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--border) 45%, transparent) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 44px 44px, 44px 44px",
          }}
        />

        {/* Personal Portfolio Top Bar */}
        <header className="border-b border-border bg-background/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
            <a href={withBasePath("/th/")} className="flex items-center gap-3">
              <Image
                src={withBasePath("/images/profile.jpg")}
                alt=""
                width={36}
                height={36}
                className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-accent/40"
              />
              <span className="flex flex-col leading-tight">
                <span className="text-sm font-bold text-foreground sm:text-base">{profile.name.en}</span>
                <span className="text-xs text-muted">{profile.headline.en}</span>
              </span>
            </a>

            <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-4 text-sm font-medium">
              <a href={withBasePath("/th/projects/")} lang="th" className="text-muted transition hover:text-accent">
                ผลงาน
              </a>
              <a href={withBasePath("/th/architecture/")} lang="th" className="text-muted transition hover:text-accent">
                สถาปัตยกรรม
              </a>
              <a href={withBasePath("/th/about/")} lang="th" className="text-muted transition hover:text-accent">
                เกี่ยวกับ
              </a>
              <a href={withBasePath("/th/contact/")} lang="th" className="text-muted transition hover:text-accent">
                ติดต่อ
              </a>
            </nav>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
          {/* Split Personal Portfolio Hero */}
          <section className="grid items-center gap-8 rounded-3xl border border-border bg-surface p-7 shadow-lg sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent-soft px-3.5 py-1 text-xs font-semibold text-accent">
                <span className="font-mono">404</span>
                <span aria-hidden="true">·</span>
                <span>Page not found</span>
                <span aria-hidden="true">/</span>
                <span lang="th">ไม่พบหน้าที่คุณต้องการ</span>
              </div>

              <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
                {profile.name.en} — {profile.headline.en}
              </h1>

              <p lang="th" className="mt-3 text-base font-medium leading-relaxed text-foreground">
                หน้านี้อาจถูกย้ายหรือยังไม่ได้เปิดเส้นทาง แต่คุณสามารถเข้าชมพอร์ตโฟลิโอ สถาปัตยกรรมระบบ และกรณีศึกษาจริงทั้งหมดได้ที่นี่
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                The page you requested does not exist or has moved. Choose your language to explore enterprise case studies, reference architecture diagrams, and downloadable CV/Proposal documents.
              </p>

              {/* Primary Bilingual Site CTAs (exact accessible names preserved) */}
              <ul className="mt-7 flex flex-wrap gap-3">
                <li>
                  <a
                    href={withBasePath("/th/")}
                    lang="th"
                    className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-on-accent shadow-sm transition hover:opacity-90"
                  >
                    ไปยังเว็บไซต์ภาษาไทย
                  </a>
                </li>
                <li>
                  <a
                    href={withBasePath("/en/")}
                    className="inline-flex items-center gap-2 rounded-xl border border-accent bg-background px-6 py-3 text-sm font-semibold text-accent transition hover:bg-accent-soft"
                  >
                    Go to the English site
                  </a>
                </li>
              </ul>

              {/* Personal social & document shortcuts */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-5 text-xs font-medium text-muted">
                <a href={withBasePath(documentPath("cv", "th"))} className="text-accent hover:underline">
                  CV (PDF) ↓
                </a>
                <a href={withBasePath(documentPath("resume", "th"))} className="text-accent hover:underline">
                  Resume (PDF) ↓
                </a>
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
              </div>
            </div>

            {/* Right: Personal Identity & Metrics Card */}
            <aside
              aria-label="Portfolio profile card"
              className="rounded-2xl border border-border bg-background p-6 shadow-xs"
            >
              <div className="flex flex-col items-center text-center">
                <Image
                  src={withBasePath("/images/profile.jpg")}
                  alt={`${profile.name.en} — ${profile.headline.en}`}
                  width={184}
                  height={184}
                  priority
                  className="h-40 w-40 rounded-full object-cover shadow-lg ring-2 ring-accent/40 sm:h-44 sm:w-44"
                />
                <p className="mt-4 text-base font-bold text-foreground">{profile.name.en}</p>
                <p className="text-xs font-semibold text-accent">12+ Years · Enterprise Architect</p>
                <p lang="th" className="mt-0.5 text-xs text-muted">
                  ชลบุรี, ประเทศไทย · ทำงานระยะไกล / ออนไซต์
                </p>
              </div>

              <p lang="th" className="mt-4 text-xs leading-relaxed text-muted">
                {profile.summary.th}
              </p>

              <ul aria-label="Core technologies" className="mt-4 flex flex-wrap gap-1.5">
                {CORE_STACK.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-xs text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <dl className="mt-5 grid grid-cols-2 gap-2.5 border-t border-border pt-4">
                {highlights.map((stat) => (
                  <div key={stat.id} className="rounded-xl border border-border bg-surface px-3.5 py-2.5">
                    <dt className="font-mono text-xl font-bold text-accent">{stat.value}</dt>
                    <dd className="mt-0.5 text-xs leading-snug text-muted" lang="th">
                      {stat.label.th}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </section>

          {/* Featured Case Studies Preview */}
          <section aria-labelledby="featured-work-h" className="mt-12">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                  FEATURED WORK · <span lang="th">ผลงานเด่นที่คัดสรร</span>
                </p>
                <h2 id="featured-work-h" className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
                  Selected Enterprise Systems
                </h2>
              </div>
              <a href={withBasePath("/th/projects/")} lang="th" className="text-sm font-semibold text-accent hover:underline">
                ดูผลงานทั้งหมด →
              </a>
            </div>

            <ul className="mt-5 grid gap-4 md:grid-cols-3">
              {featured.map((project) => (
                <li
                  key={project.slug}
                  className="group flex flex-col rounded-2xl border border-border bg-surface p-5 transition duration-200 hover:-translate-y-0.5 hover:border-accent"
                >
                  <p className="inline-flex w-fit rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent">
                    {domainById(project.domain).name.th}
                  </p>
                  <h3 lang="th" className="mt-3 text-base font-bold leading-snug text-foreground">
                    {project.title.th}
                  </h3>
                  <p lang="th" className="mt-2 flex-1 text-xs leading-relaxed text-muted">
                    {project.summary.th}
                  </p>
                  <div className="mt-4 flex items-center gap-3 border-t border-border pt-3 text-xs font-semibold">
                    <a
                      href={withBasePath(`/th/projects/${project.slug}/`)}
                      lang="th"
                      className="text-accent hover:underline"
                    >
                      อ่านกรณีศึกษา (TH) →
                    </a>
                    <span aria-hidden="true" className="text-border">
                      |
                    </span>
                    <a
                      href={withBasePath(`/en/projects/${project.slug}/`)}
                      className="text-muted hover:text-accent hover:underline"
                    >
                      EN →
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </main>

        <footer className="border-t border-border py-6 text-center text-xs text-muted">
          © {new Date().getFullYear()} {profile.name.en} · {profile.headline.en}
        </footer>
      </body>
    </html>
  );
}
