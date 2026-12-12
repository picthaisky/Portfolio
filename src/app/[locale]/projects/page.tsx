import type { Metadata } from "next";
import { getDictionary } from "@/content/i18n";
import { domains } from "@/content/domains";
import { listedProjects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";
import { assertLocale, t } from "@/lib/locale";
import { Container } from "@/components/ui";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectExplorer } from "@/components/ProjectExplorer";

export async function generateMetadata({ params }: PageProps<"/[locale]/projects">): Promise<Metadata> {
  const locale = assertLocale((await params).locale);
  const dict = getDictionary(locale);
  return pageMetadata({ locale, path: "projects", title: dict.projects.title, description: dict.projects.intro });
}

export default async function ProjectsPage({ params }: PageProps<"/[locale]/projects">) {
  const locale = assertLocale((await params).locale);
  const dict = getDictionary(locale);

  const options = [
    { id: "all" as const, label: dict.projects.filterAll, count: listedProjects.length },
    ...domains
      .map((d) => ({
        id: d.id,
        label: t(d.name, locale),
        count: listedProjects.filter((p) => p.domain === d.id).length,
      }))
      .filter((o) => o.count > 0),
  ];

  return (
    <Container className="py-12 sm:py-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{dict.projects.title}</h1>
      <p className="mt-3 max-w-3xl text-muted">{dict.projects.intro}</p>
      <p className="mt-2 max-w-3xl text-sm text-muted">{dict.common.confidentialNote}</p>
      <div className="mt-8">
        <ProjectExplorer
          options={options}
          filterLabel={dict.projects.filterLabel}
          emptyLabel={dict.projects.empty}
          statusTemplate={dict.projects.showing}
          cards={listedProjects.map((p) => ({
            key: p.slug,
            domain: p.domain,
            node: <ProjectCard project={p} locale={locale} dict={dict} />,
          }))}
        />
      </div>
    </Container>
  );
}
