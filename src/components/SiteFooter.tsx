import type { Locale } from "@/content/types";
import type { Dictionary } from "@/content/i18n";
import { profile } from "@/content/profile";
import { t } from "@/lib/locale";
import { DownloadLinks } from "./DownloadLinks";

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {new Date().getFullYear()} {t(profile.name, locale)}. {dict.footer.rights}
        </p>
        <DownloadLinks locale={locale} dict={dict} compact />
      </div>
    </footer>
  );
}
