import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LOCALES } from "@/content/types";
import { getDictionary } from "@/content/i18n";
import { domainById } from "@/content/domains";
import { flagshipProjects, getFlagship } from "@/content/projects";
import { assertLocale, formatPeriod, href, t } from "@/lib/locale";
import { pageMetadata, serializeJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { getCaseStudyDetails } from "@/content/case-study-details";
import { profile } from "@/content/profile";
import { ArchitectureDiagram, ProjectDiagramViewer } from "@/components/ArchitectureDiagram";
import { BulletList, Container, StackList } from "@/components/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => flagshipProjects.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = assertLocale(raw);
  const project = getFlagship(slug);
  if (!project) return {};
  return pageMetadata({
    locale,
    path: `projects/${project.slug}`,
    title: t(project.title, locale),
    description: t(project.summary, locale),
    type: "article",
  });
}

export default async function CaseStudyPage({ params }: PageProps<"/[locale]/projects/[slug]">) {
  const { locale: raw, slug } = await params;
  const locale = assertLocale(raw);
  const project = getFlagship(slug);
  if (!project) notFound();
  const dict = getDictionary(locale);
  const cs = dict.caseStudy;
  const details = getCaseStudyDetails(project.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: t(project.title, locale),
    description: t(project.summary, locale),
    inLanguage: locale,
    url: absoluteUrl(href(locale, `projects/${project.slug}`)),
    keywords: project.stack.join(", "),
    genre: t(domainById(project.domain).name, locale),
    author: { "@type": "Person", name: t(profile.name, locale), url: absoluteUrl(href(locale)) },
    ...(project.publicUrl ? { codeRepository: project.publicUrl } : {}),
  };

  const blocks = [
    { id: "problem", title: cs.problem, body: <p>{t(project.problem, locale)}</p> },
    { id: "solution", title: cs.solution, body: <p>{t(project.solution, locale)}</p> },
    {
      id: "architecture",
      title: cs.architecture,
      body: (
        <>
          <p className="mb-4 font-medium">{t(project.architecture.style, locale)}</p>
          <BulletList items={project.architecture.points.map((x) => t(x, locale))} />
        </>
      ),
    },
    { id: "diagram", title: cs.diagram, body: <><ArchitectureDiagram project={project} locale={locale} dict={dict} /><ProjectDiagramViewer project={project} locale={locale} dict={dict} /></> },
    {
      id: "decisions",
      title: cs.decisions,
      body: (
        <ol className="space-y-4">
          {details.decisions.map((d, i) => (
            <li key={d.decision.en} className="rounded-xl border border-border bg-surface p-5">
              <h3 className="font-semibold">
                <span className="mr-2 font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                {t(d.decision, locale)}
              </h3>
              <p className="mt-2 text-muted">
                <span className="font-medium text-foreground">{cs.why}: </span>
                {t(d.rationale, locale)}
              </p>
            </li>
          ))}
        </ol>
      ),
    },
    { id: "engineering", title: cs.engineering, body: <BulletList items={project.engineering.map((x) => t(x, locale))} /> },
    { id: "management", title: cs.management, body: <BulletList items={project.management.map((x) => t(x, locale))} /> },
  ];

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <header className="border-b border-border bg-surface">
        <Container className="py-12 sm:py-16">
          <Link href={href(locale, "projects")} className="text-sm text-muted hover:text-accent">
            ← {dict.common.backToProjects}
          </Link>
          <p className="mt-6 text-sm font-medium uppercase tracking-wide text-accent">
            {t(domainById(project.domain).name, locale)}
          </p>
          <h1 className="mt-2 max-w-4xl text-3xl font-semibold tracking-tight sm:text-4xl">{t(project.title, locale)}</h1>
          <p className="mt-4 max-w-3xl text-lg text-muted">{t(project.summary, locale)}</p>
          <dl className="mt-8 grid gap-4 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-muted">{dict.common.context}</dt>
              <dd className="font-medium">{t(project.context, locale)}</dd>
            </div>
            <div>
              <dt className="text-muted">{dict.common.role}</dt>
              <dd className="font-medium">{t(project.role, locale)}</dd>
            </div>
            <div>
              <dt className="text-muted">{dict.common.period}</dt>
              <dd className="font-medium">{formatPeriod(project.period, locale)}</dd>
            </div>
          </dl>
          <div className="mt-6">
            <StackList items={project.stack} label={dict.common.stack} />
          </div>
        </Container>
      </header>

      <Container className="grid gap-10 py-12 lg:grid-cols-[1fr_18rem]">
        <div className="space-y-10">
          {blocks.map((b) => (
            <section key={b.id} aria-labelledby={`${b.id}-h`}>
              <h2 id={`${b.id}-h`} className="text-xl font-semibold">
                {b.title}
              </h2>
              <div className="mt-3 leading-relaxed">{b.body}</div>
            </section>
          ))}
        </div>
        <aside className="h-fit rounded-xl border border-border bg-surface p-5 lg:sticky lg:top-24">
          <h2 className="font-semibold">{cs.highlights}</h2>
          <div className="mt-3 text-sm">
            <BulletList items={project.highlights.map((x) => t(x, locale))} />
          </div>
          {project.publicUrl ? (
            <a href={project.publicUrl} rel="noopener" className="mt-4 inline-block text-sm font-medium text-accent hover:underline">
              {dict.common.publicRepo} ↗
            </a>
          ) : (
            <p className="mt-4 text-xs text-muted">{dict.common.confidentialNote}</p>
          )}
        </aside>
      </Container>
    </article>
  );
}
