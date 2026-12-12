import type { MetadataRoute } from "next";
import { LOCALES } from "@/content/types";
import { flagshipProjects } from "@/content/projects";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "projects", "architecture", "about", "contact", ...flagshipProjects.map((p) => `projects/${p.slug}`)];
  return paths.flatMap((path) =>
    LOCALES.map((locale) => ({
      url: `${SITE_URL}/${locale}/${path ? `${path}/` : ""}`,
      alternates: {
        languages: Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}/${l}/${path ? `${path}/` : ""}`])),
      },
    })),
  );
}
