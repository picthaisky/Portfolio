"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/content/types";
import { otherLocale } from "@/lib/locale";
import { withBasePath } from "@/lib/site";

/**
 * Plain <a> on purpose: switching locale changes the root layout (<html lang>, fonts, metadata), so a full document
 * navigation is correct, and it avoids prefetching the other locale's layout segment, which the static export does not
 * emit for every locale.
 */
export function LocaleSwitch({ locale, label, context }: { locale: Locale; label: string; context: string }) {
  const pathname = usePathname();
  const target = otherLocale(locale);
  const switched = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), `/${target}`);
  return (
    <a
      href={withBasePath(switched)}
      hrefLang={target}
      className="rounded-full border border-border px-3 py-1 text-sm hover:border-accent hover:text-accent"
    >
      {/* Visible text stays in the accessible name (WCAG 2.5.3); the hidden prefix adds context for screen readers. */}
      <span className="sr-only">{context}: </span>
      <span lang={target}>{label}</span>
    </a>
  );
}
