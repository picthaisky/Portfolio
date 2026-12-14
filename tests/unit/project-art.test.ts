import { describe, expect, it } from "vitest";
import { projects } from "../../src/content/projects";
import { getDictionary } from "../../src/content/i18n";
import { LOCALES } from "../../src/content/types";
import { presentation, projectArt, zones } from "../../src/lib/presentation";

describe("project artwork", () => {
  it("has a distinct illustration on every card, independent of its title", () => {
    const artwork = projects.map(project => projectArt(project).split("</title>")[1]);
    expect(new Set(artwork).size).toBe(projects.length);
  });

  it.each(projects)("renders matching components in both languages for $slug", project => {
    const models = LOCALES.map(locale => {
      const props = { project, locale, dict: getDictionary(locale) };
      const svg = presentation(props);
      expect(svg).toContain('viewBox="0 0 1920 1080"');
      expect(svg).not.toMatch(/undefined|NaN/);
      return zones(props).map(zone => zone.model);
    });
    expect(models[0]).toEqual(models[1]);
  });
});
