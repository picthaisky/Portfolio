import type { Metadata } from "next";
import { IBM_Plex_Sans_Thai, JetBrains_Mono } from "next/font/google";
import "../globals.css";
import { LOCALES } from "@/content/types";
import { profile } from "@/content/profile";
import { getDictionary } from "@/content/i18n";
import { assertLocale, t } from "@/lib/locale";
import { SITE_ORIGIN } from "@/lib/site";
import { faviconPath, pageMetadata, serializeJsonLd, websiteJsonLd } from "@/lib/seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const plexThai = IBM_Plex_Sans_Thai({
  variable: "--font-plex-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const locale = assertLocale((await params).locale);
  const title = `${t(profile.name, locale)} — ${t(profile.headline, locale)}`;
  return {
    ...pageMetadata({ locale, path: "", title, description: t(profile.tagline, locale), type: "profile" }),
    metadataBase: new URL(SITE_ORIGIN),
    title: { default: title, template: `%s · ${t(profile.name, locale)}` },
    authors: [{ name: t(profile.name, locale) }],
    icons: { icon: faviconPath },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const locale = assertLocale((await params).locale);
  const dict = getDictionary(locale);
  return (
    <html lang={locale} className={`${plexThai.variable} ${jetbrains.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteJsonLd(locale)) }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-surface focus:px-4 focus:py-2"
        >
          {dict.common.skipToContent}
        </a>
        <SiteHeader locale={locale} dict={dict} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter locale={locale} dict={dict} />
      </body>
    </html>
  );
}
