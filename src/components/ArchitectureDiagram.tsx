import type { ArchitectureDiagram as Diagram } from "@/content/types";
import type { Dictionary } from "@/content/i18n";

const LANE_ORDER = ["clients", "edge", "services", "data", "external"] as const satisfies readonly (keyof Diagram)[];

/**
 * Concept architecture as five lanes (users → entry → application → data → integrations).
 * Built from HTML lists rather than an image so it is readable by screen readers, searchable and responsive.
 */
export function ArchitectureDiagram({ diagram, dict }: { diagram: Diagram; dict: Dictionary }) {
  const lanes = LANE_ORDER.filter((key) => diagram[key].length > 0);
  return (
    <figure>
      <ol className="grid gap-3 lg:grid-cols-5 lg:gap-0">
        {lanes.map((key, index) => (
          <li key={key} className="flex flex-col lg:flex-row lg:items-stretch">
            <section
              aria-label={dict.caseStudy.lanes[key]}
              className={`flex-1 rounded-xl border p-4 ${key === "services" ? "border-accent bg-accent-soft" : "border-border bg-surface"}`}
            >
              {/* text-muted on accent-soft falls below 4.5:1 in dark mode; accent keeps AA in both themes. */}
              <h3 className={`text-xs font-semibold uppercase tracking-wide ${key === "services" ? "text-accent" : "text-muted"}`}>
                {dict.caseStudy.lanes[key]}
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                {diagram[key].map((item) => (
                  <li key={item} className="rounded-md border border-border bg-background px-2.5 py-1.5 leading-snug">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
            {index < lanes.length - 1 && (
              <span aria-hidden className="flex items-center justify-center py-1 text-muted lg:px-1.5 lg:py-0">
                <span className="lg:hidden">↓</span>
                <span className="hidden lg:inline">→</span>
              </span>
            )}
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-xs text-muted">{dict.caseStudy.diagramCaption}</figcaption>
    </figure>
  );
}
