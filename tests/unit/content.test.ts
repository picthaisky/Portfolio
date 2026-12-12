import { describe, expect, it } from "vitest";
import { LOCALES, DOMAIN_IDS, type Localized } from "@/content/types";
import { projects, flagshipProjects } from "@/content/projects";
import { caseStudyDetails } from "@/content/case-study-details";
import { contactChannels, education, experience, profile, skillGroups } from "@/content/profile";
import { proposal } from "@/content/proposal";
import { getDictionary } from "@/content/i18n";
import { domains } from "@/content/domains";
import { portfolioStats } from "@/content/stats";

/** Collects every Localized value ({ en, th } with string values) in a nested structure. */
function collectLocalized(value: unknown, path = "$", out: { path: string; value: Localized }[] = []) {
  if (Array.isArray(value)) value.forEach((v, i) => collectLocalized(v, `${path}[${i}]`, out));
  else if (value && typeof value === "object") {
    const keys = Object.keys(value);
    if (keys.length === LOCALES.length && LOCALES.every((l) => typeof (value as Record<string, unknown>)[l] === "string")) {
      out.push({ path, value: value as Localized });
    } else for (const k of keys) collectLocalized((value as Record<string, unknown>)[k], `${path}.${k}`, out);
  }
  return out;
}

const publicContent = { projects, caseStudyDetails, profile, skillGroups, experience, education, contactChannels, proposal, domains, portfolioStats };

describe("public content", () => {
  const localized = collectLocalized(publicContent);

  it("has text in every locale", () => {
    const empty = localized.filter((x) => LOCALES.some((l) => x.value[l].trim() === "")).map((x) => x.path);
    expect(empty).toEqual([]);
  });

  it("contains no placeholders", () => {
    const serialized = JSON.stringify(publicContent);
    expect(serialized).not.toMatch(/\[TODO|TBD|lorem ipsum/i);
  });

  it("uses unique, URL-safe project slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("uses known domains, valid periods and non-empty stacks", () => {
    for (const p of projects) {
      expect(DOMAIN_IDS).toContain(p.domain);
      expect(p.period.from).toMatch(/^\d{4}(-(0[1-9]|1[0-2]))?$/);
      expect(p.period.to).toMatch(/^(present|\d{4}(-(0[1-9]|1[0-2]))?)$/);
      if (p.period.to !== "present") expect(p.period.to >= p.period.from).toBe(true);
      expect(p.stack.length).toBeGreaterThan(0);
      if (p.publicUrl) expect(p.publicUrl).toMatch(/^https:\/\/github\.com\//);
    }
  });

  it("gives every case study key decisions and a complete architecture diagram", () => {
    for (const p of flagshipProjects) {
      const details = caseStudyDetails[p.slug];
      expect(details, p.slug).toBeDefined();
      expect(details.decisions.length, p.slug).toBeGreaterThanOrEqual(2);
      for (const lane of ["clients", "services", "data"] as const) expect(details.diagram[lane].length, `${p.slug}.${lane}`).toBeGreaterThan(0);
    }
    expect(Object.keys(caseStudyDetails).sort()).toEqual(flagshipProjects.map((p) => p.slug).sort());
  });

  it("lists experience in reverse-chronological order (current roles first)", () => {
    const ends = experience.map((e) => (e.period.to === "present" ? "9999" : e.period.to));
    expect([...ends].sort().reverse()).toEqual(ends);
  });

  it("exposes only intended contact channels on the website", () => {
    for (const c of contactChannels) if (c.href) expect(c.href).toMatch(/^(https:|mailto:|tel:\+)/);
    const onWebsite = (id: string) => contactChannels.find((c) => c.id === id)?.showOnWebsite;
    expect(onWebsite("phone")).toBe(false);
    expect(onWebsite("address")).toBe(false);
    for (const c of contactChannels) expect(c.showOnWebsite || c.showInDocuments, c.id).toBe(true);
  });
});

describe("dictionaries", () => {
  it("define the same keys in every locale", () => {
    const shape = (v: unknown): unknown =>
      v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v;
    const [first, ...rest] = LOCALES.map((l) => shape(getDictionary(l)));
    for (const other of rest) expect(other).toEqual(first);
  });
});
