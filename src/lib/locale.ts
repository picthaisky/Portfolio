import { LOCALES, type Locale, type Localized, type Period } from "@/content/types";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Narrows a route param to a Locale; static export only renders known locales, so failure is a programming error. */
export function assertLocale(value: string): Locale {
  if (!isLocale(value)) {
    throw new Error(`Unsupported locale "${value}". Expected one of: ${LOCALES.join(", ")}`);
  }
  return value;
}

export function t(text: Localized, locale: Locale): string {
  return text[locale];
}

export function otherLocale(locale: Locale): Locale {
  return locale === "th" ? "en" : "th";
}

export function href(locale: Locale, path = ""): string {
  const clean = path.replace(/^\/+|\/+$/g, "");
  return clean ? `/${locale}/${clean}/` : `/${locale}/`;
}

export function L(en: string, th: string): Localized {
  return { en, th };
}

const PRESENT: Localized = { en: "Present", th: "ปัจจุบัน" };

export function formatPeriod(period: Period, locale: Locale): string {
  const to = period.to === "present" ? PRESENT[locale] : period.to;
  return `${period.from} – ${to}`;
}
