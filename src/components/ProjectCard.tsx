import { ProjectDiagramViewer } from "./ArchitectureDiagram";
import Link from "next/link";
import type { Locale, Project } from "@/content/types";
import type { Dictionary } from "@/content/i18n";
import { domainById } from "@/content/domains";
import { href, t } from "@/lib/locale";
import { StackList } from "./ui";

export function ProjectCard({ project, locale, dict }: { project: Project; locale: Locale; dict: Dictionary }) {
  const hasPage = project.tier === 1;
  const title = t(project.title, locale);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-6 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-accent hover:shadow-md">
      <ProjectDiagramViewer project={project} locale={locale} dict={dict} card />
      <div className="flex items-center justify-between gap-2">
        <p className="inline-flex rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent">
          {t(domainById(project.domain).name, locale)}
        </p>
        <span className="font-mono text-xs text-muted">{project.period.from}</span>
      </div>
      <h3 className="mt-3 text-lg font-bold leading-snug tracking-tight text-foreground">
        {hasPage ? (
          <Link href={href(locale, `projects/${project.slug}`)} className="transition group-hover:text-accent">
            {title}
          </Link>
        ) : (
          title
        )}
      </h3>
      <p className="mt-1 text-xs font-medium text-muted">{t(project.context, locale)}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{t(project.summary, locale)}</p>
      <div className="mt-4 pt-3 border-t border-border">
        <StackList items={project.stack.slice(0, 5)} label={dict.common.stack} />
      </div>
      {hasPage ? (
        <Link
          href={href(locale, `projects/${project.slug}`)}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
          aria-label={`${dict.common.viewCaseStudy}: ${title}`}
        >
          <span>{dict.common.viewCaseStudy}</span>
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </Link>
      ) : project.publicUrl ? (
        <a
          href={project.publicUrl}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
          rel="noopener"
        >
          <span>{dict.common.publicRepo}</span>
          <span aria-hidden="true">↗</span>
        </a>
      ) : null}
    </article>
  );
}
