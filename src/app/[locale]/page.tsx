import Link from "next/link";
import { getDictionary } from "@/content/i18n";
import { profile } from "@/content/profile";
import { domains } from "@/content/domains";
import { flagshipProjects, projectsByDomain } from "@/content/projects";
import { portfolioStats } from "@/content/stats";
import { deliveryProcess } from "@/content/approach";
import { assertLocale, href, t } from "@/lib/locale";
import { Container, Section, StatTile } from "@/components/ui";
import { ProjectCard } from "@/components/ProjectCard";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = assertLocale((await params).locale);
  const dict = getDictionary(locale);

  return (
    <>
      <section className="border-b border-border bg-surface">
        <Container className="py-16 sm:py-24">
          <p className="text-sm font-medium uppercase tracking-widest text-accent">{dict.home.eyebrow}</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            {t(profile.tagline, locale)}
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-muted">{t(profile.summary, locale)}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={href(locale, "projects")}
              className="rounded-lg bg-accent px-5 py-2.5 font-medium text-white hover:opacity-90 dark:text-slate-900"
            >
              {dict.home.ctaProjects}
            </Link>
            <Link
              href={href(locale, "contact")}
              className="rounded-lg border border-border px-5 py-2.5 font-medium hover:border-accent hover:text-accent"
            >
              {dict.home.ctaContact}
            </Link>
          </div>
        </Container>
      </section>

      <Section id="stats" title={dict.home.statsTitle}>
        <dl className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {portfolioStats.map((s) => (
            <StatTile key={s.id} value={s.value} label={t(s.label, locale)} />
          ))}
        </dl>
      </Section>

      <Section id="flagship" title={dict.home.flagshipTitle}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {flagshipProjects.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} locale={locale} dict={dict} />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="domains" title={dict.home.domainsTitle}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {domains.map((d) => (
            <li key={d.id} className="rounded-xl border border-border bg-surface p-5">
              <h3 className="font-semibold">{t(d.name, locale)}</h3>
              <p className="mt-2 text-sm text-muted">{t(d.description, locale)}</p>
              <p className="mt-3 text-xs font-medium text-accent">
                {dict.projects.count(projectsByDomain(d.id).length)}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="approach" title={dict.home.approachTitle}>
        <ol className="grid gap-4 md:grid-cols-3">
          {deliveryProcess.map((step, i) => (
            <li key={step.title.en} className="rounded-xl border border-border bg-surface p-5">
              <p className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 font-semibold">{t(step.title, locale)}</h3>
              <p className="mt-2 text-sm text-muted">{t(step.body, locale)}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
