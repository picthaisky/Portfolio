import type { MetadataRoute } from "next";
import { DEFAULT_LOCALE, LOCALES } from "@/content/types";
import { flagshipProjects } from "@/content/projects";
import { href } from "@/lib/locale";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "projects", "architecture", "about", "contact", ...flagshipProjects.map((p) => `projects/${p.slug}`)];
  return paths.flatMap((path) => {
    const languages: Record<string, string> = Object.fromEntries(LOCALES.map((l) => [l, absoluteUrl(href(l, path))]));
    languages["x-default"] = absoluteUrl(href(DEFAULT_LOCALE, path));
    return LOCALES.map((locale) => ({
      url: absoluteUrl(href(locale, path)),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : path.startsWith("projects/") ? 0.7 : 0.8,
      alternates: { languages },
    }));
  });
}
