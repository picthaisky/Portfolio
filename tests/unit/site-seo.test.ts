import { describe, expect, it } from "vitest";
import { normalizeBasePath, withBasePath } from "@/lib/site";
import { pageMetadata, serializeJsonLd } from "@/lib/seo";

describe("normalizeBasePath", () => {
  it.each([
    [undefined, ""],
    ["", ""],
    ["/", ""],
    ["portfolio", "/portfolio"],
    ["/portfolio/", "/portfolio"],
    [" /a/b ", "/a/b"],
  ])("normalizes %j to %j", (raw, expected) => {
    expect(normalizeBasePath(raw)).toBe(expected);
  });

  it("rejects values that are not URL paths", () => {
    expect(() => normalizeBasePath("/bad path")).toThrow(/Invalid NEXT_PUBLIC_BASE_PATH/);
    expect(() => normalizeBasePath("https://x.y")).toThrow(/Invalid NEXT_PUBLIC_BASE_PATH/);
  });
});

describe("withBasePath", () => {
  it("requires site-relative paths", () => {
    expect(() => withBasePath("downloads/x.pdf")).toThrow(/site-relative/);
  });
});

describe("serializeJsonLd", () => {
  it("escapes < so content cannot close the script tag", () => {
    const out = serializeJsonLd({ name: "</script><script>alert(1)</script>" });
    expect(out).not.toContain("<");
    expect(JSON.parse(out)).toEqual({ name: "</script><script>alert(1)</script>" });
  });
});

describe("pageMetadata", () => {
  it("emits canonical, hreflang for every locale and x-default", () => {
    const meta = pageMetadata({ locale: "th", path: "projects", title: "T", description: "D" });
    const languages = meta.alternates?.languages as Record<string, string>;
    expect(meta.alternates?.canonical).toMatch(/\/th\/projects\/$/);
    expect(Object.keys(languages).sort()).toEqual(["en", "th", "x-default"]);
    expect(languages["x-default"]).toMatch(/\/en\/projects\/$/);
  });
});
