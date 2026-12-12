import Link from "next/link";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/content/i18n";
import { profile } from "@/content/profile";
import { href, t } from "@/lib/locale";
import { LocaleSwitch } from "./LocaleSwitch";
import { NavLinks } from "./NavLinks";

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const items = [
    { path: "projects", label: dict.nav.projects },
    { path: "architecture", label: dict.nav.architecture },
    { path: "about", label: dict.nav.about },
    { path: "contact", label: dict.nav.contact },
  ].map((i) => ({ href: href(locale, i.path), label: i.label }));

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href={href(locale)} className="font-semibold tracking-tight">
          {t(profile.shortName, locale)}
          <span className="ml-2 hidden text-sm font-normal text-muted sm:inline">
            {dict.home.eyebrow}
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <NavLinks items={items} />
          <LocaleSwitch locale={locale} label={dict.common.switchLanguage} ariaLabel={dict.common.switchLanguageLabel} />
        </div>
      </div>
    </header>
  );
}
