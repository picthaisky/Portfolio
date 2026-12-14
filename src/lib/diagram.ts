import type { ArchitectureDiagram, Locale, Project } from "@/content/types";
import type { Dictionary } from "@/content/i18n";
import { getCaseStudyDetails } from "@/content/case-study-details";
import { catalogueFlows } from "@/content/catalogue-flows";

export type DiagramProps = { project: Project; locale: Locale; dict: Dictionary };
type Lane = { icon: keyof ArchitectureDiagram; label: string; items: string[] };

export function lanesFor({ project, locale, dict }: DiagramProps): Lane[] {
  if (project.tier === 1) {
    const { diagram } = getCaseStudyDetails(project.slug);
    const order = ["clients", "edge", "services", "data", "external"] as const;
    return order.filter(key => diagram[key].length).map(icon => ({
      icon, label: dict.caseStudy.lanes[icon], items: diagram[icon],
    }));
  }
  const flow = catalogueFlows[project.slug][locale];
  const labels = locale === "th" ? ["จุดเริ่มต้น", "การทำงานหลัก", "ผลลัพธ์"] : ["Input", "Processing", "Outcome"];
  return (["clients", "services", "external"] as const).map((icon, i) => ({
    icon, label: labels[i], items: [flow[i]],
  }));
}
