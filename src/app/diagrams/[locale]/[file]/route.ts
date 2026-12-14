import { projects } from "@/content/projects";
import { LOCALES } from "@/content/types";
import { getDictionary } from "@/content/i18n";
import { assertLocale } from "@/lib/locale";
import { presentation } from "@/lib/presentation";

export const dynamic = "force-static";

export function generateStaticParams() {
  return LOCALES.flatMap(locale => projects.map(p => ({ locale, file: p.slug + ".svg" })));
}

export async function GET(_: Request, context: RouteContext<"/diagrams/[locale]/[file]">) {
  const params = await context.params;
  const locale = assertLocale(params.locale);
  const project = projects.find(p => p.slug + ".svg" === params.file);
  if (!project) return new Response(null, { status: 404 });
  const dict = getDictionary(locale);
  const svg = presentation({ project, locale, dict });
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml; charset=utf-8" } });
}
