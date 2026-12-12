"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/content/types";
import { otherLocale } from "@/lib/locale";

export function LocaleSwitch({ locale, label, ariaLabel }: { locale: Locale; label: string; ariaLabel: string }) {
  const pathname = usePathname();
  const target = otherLocale(locale);
  const switched = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), `/${target}`);
  return (
    <Link
      href={switched}
      hrefLang={target}
      lang={target}
      aria-label={ariaLabel}
      className="rounded-full border border-border px-3 py-1 text-sm hover:border-accent hover:text-accent"
    >
      {label}
    </Link>
  );
}
