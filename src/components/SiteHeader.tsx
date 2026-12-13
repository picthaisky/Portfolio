import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/content/i18n";
import { profile } from "@/content/profile";
import { href, t } from "@/lib/locale";
import { withBasePath } from "@/lib/site";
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
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href={href(locale)} className="group flex items-center gap-3 font-semibold tracking-tight">
          <Image
            src={withBasePath("/images/profile.jpg")}
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-accent/40 transition group-hover:ring-accent"
          />
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-bold text-foreground sm:text-base">{t(profile.shortName, locale)}</span>
            <span className="hidden text-xs font-normal text-muted sm:inline">{dict.home.eyebrow}</span>
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <NavLinks items={items} />
          <LocaleSwitch locale={locale} label={dict.common.switchLanguage} context={dict.common.switchLanguageLabel} />
        </div>
      </div>
    </header>
  );
}
