import { projects } from "@/content/projects";
import { projectArt } from "@/lib/presentation";

export const dynamic = "force-static";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ file: slug + ".svg" }));
}

export async function GET(_: Request, context: RouteContext<"/project-art/[file]">) {
  const { file } = await context.params;
  const project = projects.find(p => p.slug + ".svg" === file);
  if (!project) return new Response(null, { status: 404 });
  return new Response(projectArt(project), { headers: { "Content-Type": "image/svg+xml; charset=utf-8" } });
}
