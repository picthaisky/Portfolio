import type { Metadata } from "next";
import { DEFAULT_LOCALE, LOCALES, type Locale } from "@/content/types";
import { contactChannels, profile, skillGroups } from "@/content/profile";
import { href, t } from "@/lib/locale";
import { absoluteUrl, withBasePath } from "@/lib/site";

const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;

export function ogImagePath(locale: Locale): string {
  return `/og/og-${locale}.png`;
}

interface PageMetaInput {
  locale: Locale;
  /** Route path below the locale, e.g. "projects/warehouse-control-system"; "" for the home page. */
  path: string;
  title?: string;
  description: string;
  type?: "website" | "article" | "profile";
}

/** Canonical URL, hreflang alternates (incl. x-default), Open Graph and Twitter card for one localized page. */
export function pageMetadata({ locale, path, title, description, type = "website" }: PageMetaInput): Metadata {
  const url = absoluteUrl(href(locale, path));
  const languages: Record<string, string> = Object.fromEntries(LOCALES.map((l) => [l, absoluteUrl(href(l, path))]));
  languages["x-default"] = absoluteUrl(href(DEFAULT_LOCALE, path));
  const image = { url: absoluteUrl(ogImagePath(locale)), ...OG_IMAGE_SIZE, alt: t(profile.headline, locale) };
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      ...(title ? { title } : {}),
      description,
      url,
      type,
      locale: locale === "th" ? "th_TH" : "en_GB",
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => (l === "th" ? "th_TH" : "en_GB")),
      siteName: t(profile.name, locale),
      images: [image],
    },
    twitter: { card: "summary_large_image", ...(title ? { title } : {}), description, images: [image.url] },
  };
}

export const faviconPath = withBasePath("/favicon.svg");

type JsonLd = Record<string, unknown>;

/** Serializes JSON-LD safely for an inline <script>: "<" is escaped so content cannot close the tag. */
export function serializeJsonLd(data: JsonLd): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function personJsonLd(locale: Locale): JsonLd {
  const email = contactChannels.find((c) => c.id === "email");
  const sameAs = contactChannels
    .filter((c) => c.showOnWebsite && (c.id === "github" || c.id === "linkedin"))
    .flatMap((c) => (c.href ? [c.href] : []));
  return {
    "@type": "Person",
    "@id": `${absoluteUrl("/")}#person`,
    name: t(profile.name, locale),
    jobTitle: t(profile.headline, locale),
    description: t(profile.summary, locale),
    url: absoluteUrl(href(locale)),
    ...(email?.showOnWebsite && email.href ? { email: email.href } : {}),
    sameAs,
    address: { "@type": "PostalAddress", addressLocality: "Chonburi", addressCountry: "TH" },
    knowsAbout: skillGroups.flatMap((g) => g.items).slice(0, 30),
  };
}

export function websiteJsonLd(locale: Locale): JsonLd {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${absoluteUrl("/")}#website`,
        url: absoluteUrl(href(locale)),
        name: `${t(profile.name, locale)} — ${t(profile.headline, locale)}`,
        inLanguage: locale,
        author: { "@id": `${absoluteUrl("/")}#person` },
      },
      personJsonLd(locale),
    ],
  };
}
