import { readFileSync } from "node:fs";

/** Every public page, read from the exported sitemap so new pages are covered automatically. */
export function sitemapPaths(): string[] {
  const xml = readFileSync("out/sitemap.xml", "utf8");
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  if (paths.length === 0) throw new Error("out/sitemap.xml lists no pages; run `npm run build` first.");
  return [...new Set(paths)];
}

export function localeOf(path: string): "en" | "th" {
  const locale = path.split("/")[1];
  if (locale !== "en" && locale !== "th") throw new Error(`Path without a locale: ${path}`);
  return locale;
}
