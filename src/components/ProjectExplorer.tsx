"use client";

import { useState, type ReactNode } from "react";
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
}: {
  options: FilterOption[];
  cards: { domain: DomainId; key: string; node: ReactNode }[];
  filterLabel: string;
  emptyLabel: string;
}) {
  const [active, setActive] = useState<FilterOption["id"]>("all");
  const visible = active === "all" ? cards : cards.filter((c) => c.domain === active);

  return (
    <div>
      <div role="group" aria-label={filterLabel} className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={active === o.id}
            onClick={() => setActive(o.id)}
            className={`rounded-full border px-3 py-1 text-sm ${
              active === o.id
                ? "border-accent bg-accent-soft font-medium text-foreground"
                : "border-border text-muted hover:border-accent"
            }`}
          >
            {o.label} <span className="text-xs opacity-70">({o.count})</span>
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <p className="mt-8 text-muted">{emptyLabel}</p>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
