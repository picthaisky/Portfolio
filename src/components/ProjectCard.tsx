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
    <article className="flex h-full flex-col rounded-xl border border-border bg-surface p-5 transition hover:border-accent">
      <p className="text-xs font-medium uppercase tracking-wide text-accent">
        {t(domainById(project.domain).name, locale)}
      </p>
      <h3 className="mt-2 text-lg font-semibold leading-snug">
        {hasPage ? (
          <Link href={href(locale, `projects/${project.slug}`)} className="hover:text-accent">
            {title}
          </Link>
        ) : (
          title
        )}
      </h3>
      <p className="mt-1 text-sm text-muted">{t(project.context, locale)}</p>
      <p className="mt-3 flex-1 text-sm">{t(project.summary, locale)}</p>
      <div className="mt-4">
        <StackList items={project.stack.slice(0, 6)} label={dict.common.stack} />
      </div>
      {hasPage ? (
        <Link
          href={href(locale, `projects/${project.slug}`)}
          className="mt-4 text-sm font-medium text-accent hover:underline"
          aria-label={`${dict.common.viewCaseStudy}: ${title}`}
        >
          {dict.common.viewCaseStudy} →
        </Link>
      ) : project.publicUrl ? (
        <a href={project.publicUrl} className="mt-4 text-sm font-medium text-accent hover:underline" rel="noopener">
          {dict.common.publicRepo} ↗
        </a>
      ) : null}
    </article>
  );
}
