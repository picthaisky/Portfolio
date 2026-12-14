import Image from "next/image";
import { zones } from "@/lib/presentation";
import { type DiagramProps } from "@/lib/diagram";
import { withBasePath } from "@/lib/site";
import { DiagramViewer } from "./DiagramViewer";
import { StackList } from "./ui";

export function ArchitectureDiagram(props: DiagramProps) {
  const lanes = zones(props);
  const {project, locale} = props;
  const src = withBasePath(`/diagrams/${locale}/${project.slug}.svg`);
  const flow = props.project.tier === 2;
  return (
    <figure className="@container">
      <a href={src} target="_blank" rel="noopener" className="block rounded-xl text-sm font-semibold text-accent">
        <Image width={1920} height={1080} src={src} unoptimized className="w-full rounded-xl"
          alt={`${props.dict.caseStudy.diagram} — ${project.title[locale]}`} />
        <span className="inline-flex min-h-11 items-center underline underline-offset-4">
          {locale === "th" ? "เปิดภาพเต็มขนาด ↗" : "Open full-size diagram ↗"}
        </span>
      </a>
      <ol className="grid gap-3 @min-[36rem]:grid-cols-2 @min-[56rem]:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]">
        {lanes.map(({ label, items }, i) => (
          <li key={label} className="rounded-xl border border-border bg-surface p-3 [overflow-wrap:anywhere]">
            <h3 className="font-semibold"><span className="mr-2 font-mono text-sm text-accent">0{i+1}</span>{label}</h3>
            <ul className="mt-2 divide-y divide-border text-sm leading-relaxed">
              {items.map(item => <li key={item} className="py-1.5">{item}</li>)}
            </ul>
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-sm text-muted">
        {flow ? (props.locale === "th" ? "ลำดับการทำงานระดับแนวคิดจากคำอธิบายโครงการ" : "Conceptual workflow based on the project summary.") : props.dict.caseStudy.diagramCaption}
      </figcaption>
    </figure>
  );
}

export function ProjectDiagramViewer({ card, ...props }: DiagramProps & { card?: boolean }) {
  const { project, locale, dict } = props;
  const thai = locale === "th";
  return (
    <DiagramViewer preview={card ? withBasePath(`/project-art/${project.slug}.svg`) : undefined} title={project.title[locale]} label={thai ? "ดูแผนภาพระบบ" : "View system diagram"} close={thai ? "ปิด" : "Close"}>
      <p className="mb-5 max-w-3xl leading-relaxed">{project.summary[locale]}</p>
      <ArchitectureDiagram {...props} />
      <a download href={withBasePath(`/diagrams/${locale}/${project.slug}.svg`)}
        className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4">
        {thai ? "ดาวน์โหลดแผนภาพ SVG" : "Download SVG diagram"}
      </a>
      <div className="mt-5"><StackList items={project.stack} label={dict.common.stack} /></div>
    </DiagramViewer>
  );
}
