export const LOCALES = ["th", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

/** A string available in every supported locale. */
export type Localized = Record<Locale, string>;

export const DOMAIN_IDS = [
  "manufacturing",
  "supply-chain",
  "governance",
  "people",
  "back-office",
  "integration",
  "ai",
  "platform",
  "saas",
] as const;
export type DomainId = (typeof DOMAIN_IDS)[number];

export interface Domain {
  id: DomainId;
  name: Localized;
  description: Localized;
}

/** Tier 1 = flagship case study with its own page; Tier 2 = card in the catalogue. */
export type Tier = 1 | 2;

/** "present" marks work that is still active. Dates are YYYY-MM, or YYYY when the month is not known. */
export interface Period {
  from: string;
  to: string | "present";
}

interface ProjectBase {
  slug: string;
  domain: DomainId;
  /** Anonymized, generic name for confidential work. */
  title: Localized;
  /** Anonymized sector of the client, e.g. "Plastic-packaging manufacturer". */
  context: Localized;
  period: Period;
  role: Localized;
  summary: Localized;
  stack: string[];
  /** Only for repositories that are already public. */
  publicUrl?: string;
}

export interface CaseStudyProject extends ProjectBase {
  tier: 1;
  problem: Localized;
  solution: Localized;
  architecture: { style: Localized; points: Localized[] };
  engineering: Localized[];
  management: Localized[];
  highlights: Localized[];
}

export interface CatalogueProject extends ProjectBase {
  tier: 2;
}

export type Project = CaseStudyProject | CatalogueProject;

export interface SkillGroup {
  name: Localized;
  items: string[];
}

export interface Experience {
  company: Localized;
  role: Localized;
  period: Period;
  points: Localized[];
}

/** An architecture decision with its reasoning, written ADR-style for the case-study page. */
export interface KeyDecision {
  decision: Localized;
  rationale: Localized;
}

/**
 * Concept-level architecture view: generic component names only (no internal system names or hosts).
 * Lanes render left to right: who uses it → entry/identity → application → data → external systems.
 */
export interface ArchitectureDiagram {
  clients: string[];
  edge: string[];
  services: string[];
  data: string[];
  external: string[];
}

export interface CaseStudyDetails {
  decisions: KeyDecision[];
  diagram: ArchitectureDiagram;
}

export type ContactChannelId = "email" | "phone" | "line" | "linkedin" | "github" | "location" | "address";

export interface ContactChannel {
  id: ContactChannelId;
  label: Localized;
  value: Localized;
  href?: string;
  /** Shown in the website HTML. False keeps a channel out of easy scraping (e.g. a phone number). */
  showOnWebsite: boolean;
  /** Shown in the CV, Resume and Proposal. */
  showInDocuments: boolean;
}
