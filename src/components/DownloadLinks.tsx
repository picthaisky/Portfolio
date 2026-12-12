import type { Locale } from "@/content/types";
import type { Dictionary } from "@/content/i18n";
import { documentPath } from "@/content/profile";
import { withBasePath } from "@/lib/site";

export function DownloadLinks({ locale, dict, compact = false }: { locale: Locale; dict: Dictionary; compact?: boolean }) {
  const docs = [
    { key: "cv", label: dict.common.cv },
    { key: "resume", label: dict.common.resume },
    { key: "proposal", label: dict.common.proposal },
  ] as const;
  return (
    <ul className={compact ? "flex gap-4" : "flex flex-wrap gap-3"} aria-label={dict.common.downloads}>
      {docs.map((d) => (
        <li key={d.key}>
          <a
            href={withBasePath(documentPath(d.key, locale))}
            download
            className={
              compact
                ? "hover:text-accent"
                : "inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 font-medium hover:border-accent hover:text-accent"
            }
          >
            {d.label} (PDF)
          </a>
        </li>
      ))}
    </ul>
  );
}
