"use client";

import { useId, useState, type ReactNode } from "react";
import type { DomainId } from "@/content/types";

interface FilterOption {
  id: DomainId | "all";
  label: string;
  count: number;
}

/**
 * Client-side domain filter. Cards are rendered on the server and passed in keyed by domain,
 * so the page stays fully static and readable without JavaScript.
 */
export function ProjectExplorer({
  options,
  cards,
  filterLabel,
  emptyLabel,
  statusTemplate,
}: {
  options: FilterOption[];
  cards: { domain: DomainId; key: string; node: ReactNode }[];
  filterLabel: string;
  emptyLabel: string;
  /** e.g. "Showing {shown} of {total} projects"; announced politely when the filter changes (WCAG 4.1.3). */
  statusTemplate: string;
}) {
  const [active, setActive] = useState<FilterOption["id"]>("all");
  const resultsId = useId();
  const visible = active === "all" ? cards : cards.filter((c) => c.domain === active);
  const status = statusTemplate.replace("{shown}", String(visible.length)).replace("{total}", String(cards.length));

  return (
    <div>
      <div role="group" aria-label={filterLabel} className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={active === o.id}
            aria-controls={resultsId}
            onClick={() => setActive(o.id)}
            className={`rounded-full border px-3 py-1 text-sm ${
              active === o.id
                ? "border-accent bg-accent-soft font-medium text-foreground"
                : "border-border text-muted hover:border-accent"
            }`}
          >
            {o.label} <span className="text-xs">({o.count})</span>
          </button>
        ))}
      </div>
      <p role="status" className="mt-4 text-sm text-muted">
        {status}
      </p>
      {visible.length === 0 ? (
        <p id={resultsId} className="mt-4 text-muted">
          {emptyLabel}
        </p>
      ) : (
        <ul id={resultsId} data-testid="project-results" className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((c) => (
            <li key={c.key} className="relative">
              {c.node}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
