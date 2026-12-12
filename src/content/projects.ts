import type { CaseStudyProject, DomainId, Project } from "./types";
import { caseStudies } from "./projects.case-studies";
import { catalogue } from "./projects.catalogue";

export const projects: Project[] = [...caseStudies, ...catalogue];

const byRecency = (a: Project, b: Project) => b.period.to.localeCompare(a.period.to) || b.period.from.localeCompare(a.period.from);

/** Case studies first, then catalogue entries, each newest first. */
export const listedProjects: Project[] = [...projects].sort((a, b) => a.tier - b.tier || byRecency(a, b));

/** Order is curated in projects.case-studies.ts (strongest first). */
export const flagshipProjects: CaseStudyProject[] = caseStudies;

export function getFlagship(slug: string): CaseStudyProject | undefined {
  return flagshipProjects.find((p) => p.slug === slug);
}

export function projectsByDomain(domain: DomainId): Project[] {
  return projects.filter((p) => p.domain === domain);
}

// Fail the build on duplicate slugs rather than silently shadowing a page.
const seen = new Set<string>();
for (const p of projects) {
  if (seen.has(p.slug)) throw new Error(`Duplicate project slug "${p.slug}"`);
  seen.add(p.slug);
}
