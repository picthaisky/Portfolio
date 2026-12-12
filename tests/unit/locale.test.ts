import { describe, expect, it } from "vitest";
import { assertLocale, formatPeriod, formatYearMonth, href, otherLocale } from "@/lib/locale";

describe("formatYearMonth", () => {
  it("formats year-month with English month names", () => {
    expect(formatYearMonth("2023-07", "en")).toBe("Jul 2023");
  });

  it("formats year-month in Thai with the Buddhist Era", () => {
    expect(formatYearMonth("2023-07", "th")).toBe("ก.ค. 2566");
  });

  it("keeps year-only values and converts them to the Buddhist Era in Thai", () => {
    expect(formatYearMonth("2018", "en")).toBe("2018");
    expect(formatYearMonth("2018", "th")).toBe("2561");
  });

  it.each(["2023-13", "23-07", "2023/07", "", "present"])("rejects invalid value %j", (value) => {
    expect(() => formatYearMonth(value, "en")).toThrow(/Invalid period date/);
  });
});

describe("formatPeriod", () => {
  it("renders an open-ended period", () => {
    expect(formatPeriod({ from: "2024-09", to: "present" }, "en")).toBe("Sep 2024 – Present");
    expect(formatPeriod({ from: "2024-09", to: "present" }, "th")).toBe("ก.ย. 2567 – ปัจจุบัน");
  });

  it("renders a closed period", () => {
    expect(formatPeriod({ from: "2014", to: "2018" }, "en")).toBe("2014 – 2018");
  });
});

describe("routing helpers", () => {
  it("builds trailing-slash locale paths", () => {
    expect(href("en")).toBe("/en/");
    expect(href("th", "projects")).toBe("/th/projects/");
    expect(href("en", "/projects/abc/")).toBe("/en/projects/abc/");
  });

  it("narrows supported locales and rejects others", () => {
    expect(assertLocale("th")).toBe("th");
    expect(() => assertLocale("fr")).toThrow(/Unsupported locale/);
  });

  it("returns the other locale", () => {
    expect(otherLocale("th")).toBe("en");
    expect(otherLocale("en")).toBe("th");
  });
});
