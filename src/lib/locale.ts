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
const INTL_LOCALE: Record<Locale, string> = { en: "en-US", th: "th-TH" };
/** th-TH formats dates in the Buddhist Era; year-only values are converted the same way for consistency. */
const BUDDHIST_ERA_OFFSET = 543;

/** Formats "YYYY-MM" as "Jul 2023" / "ก.ค. 2566", and "YYYY" as "2023" / "2566". */
export function formatYearMonth(value: string, locale: Locale): string {
  const match = /^(\d{4})(?:-(0[1-9]|1[0-2]))?$/.exec(value);
  if (!match) throw new Error(`Invalid period date "${value}". Expected YYYY or YYYY-MM.`);
  const [, year, month] = match;
  if (!month) return locale === "th" ? String(Number(year) + BUDDHIST_ERA_OFFSET) : year;
  return new Intl.DateTimeFormat(INTL_LOCALE[locale], { month: "short", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(Number(year), Number(month) - 1, 1)),
  );
}

export function formatPeriod(period: Period, locale: Locale): string {
  const to = period.to === "present" ? PRESENT[locale] : formatYearMonth(period.to, locale);
  return `${formatYearMonth(period.from, locale)} – ${to}`;
}
