import { lanesFor, type DiagramProps } from "./diagram";
import { gradients, isometric, type Model } from "./isometric";
import { domainById } from "@/content/domains";

type Zone = { label: string; items: string[]; model: Model };

// The illustrations describe roles, independent of translated labels.
const catalogueModels: Record<string, [Model, Model, Model]> = {
  "erp-mrp-blueprint": ["document", "processor", "database"],
  "raw-material-stock-planning": ["parcels", "processor", "analytics"],
  "carbon-footprint": ["document", "processor", "analytics"],
  "discrete-event-simulation": ["machine", "processor", "screen"],
  "imports-control-tower": ["database", "parcels", "screen"],
  "inventory-aging": ["database", "processor", "analytics"],
  "sales-force-checkin": ["phone", "network", "analytics"],
  "omnichannel-oms": ["network", "servers", "parcels"],
  "price-confirmation": ["document", "processor", "document"],
  "customer-credit": ["document", "database", "gateway"],
  "fire-extinguisher-inspection": ["phone", "servers", "database"],
  "multilingual-complaint-pwa": ["phone", "processor", "document"],
  "work-permit": ["document", "database", "calendar"],
  "online-form-approvals": ["document", "gateway", "screen"],
  "api-gateway": ["network", "gateway", "servers"],
  "central-identity": ["screen", "gateway", "network"],
  "department-performance-hub": ["document", "servers", "analytics"],
  "pmo-meeting-actions": ["screen", "processor", "analytics"],
  "organization-master": ["document", "database", "network"],
  "canteen-rental": ["document", "processor", "gateway"],
  "petty-cash": ["document", "network", "analytics"],
  "booking": ["screen", "calendar", "gateway"],
  "hr-contracts": ["document", "database", "screen"],
  "recruitment": ["screen", "servers", "calendar"],
  "payroll-memo": ["calendar", "gateway", "database"],
  "capex": ["document", "gateway", "parcels"],
  "helpdesk": ["screen", "servers", "document"],
  "help-center": ["document", "screen", "network"],
  "sap-integration-api": ["database", "servers", "database"],
  "artwork-api": ["document", "network", "document"],
  "contract-documents": ["document", "calendar", "network"],
  "chat-notification-hub": ["network", "servers", "screen"],
  "file-storage-gateway": ["screen", "servers", "database"],
  "pdf-rendering": ["document", "servers", "document"],
  "project-information": ["network", "servers", "database"],
  "nexus-agent": ["network", "processor", "analytics"],
  "slip-verification": ["phone", "processor", "gateway"],
  "meeting-copilot": ["screen", "processor", "document"],
  "rag-chatbot": ["screen", "database", "document"],
  "ai-document-to-excel": ["document", "processor", "sheet"],
  "agentic-finance": ["sheet", "processor", "analytics"],
  "cicd-baseline": ["network", "servers", "cluster"],
  "erp-containerization-kit": ["database", "servers", "cluster"],
  "devops-standard": ["document", "cluster", "servers"],
  "saas-control-plane": ["database", "servers", "gateway"],
  "edtech-platform": ["screen", "processor", "screen"],
  "strategy-game-backend": ["gateway", "servers", "analytics"],
};

// Highlight the distinguishing component of each case study.
type Role = ReturnType<typeof lanesFor>[number]["icon"];
const caseStudyModels: Record<string, Partial<Record<Role, Model>>> = {
  "enterprise-back-office-portal": { data: "cluster" },
  "manufacturing-execution-system": { services: "machine", data: "cluster" },
  "factory-performance-monitor": { clients: "analytics", services: "machine" },
  "warehouse-control-system": { clients: "phone", services: "parcels" },
  "export-shipping-platform": { services: "parcels", data: "cluster" },
  "procurement-control-tower": { clients: "analytics", services: "processor" },
  "ai-tax-invoice-capture": { services: "processor", data: "document" },
  "audit-capa-qms": { services: "document", data: "cluster" },
  "enterprise-risk-intelligence": { clients: "analytics", services: "processor", data: "cluster" },
  "claims-complaints-platform": { data: "document" },
  "annual-performance-evaluation": { services: "sheet" },
  "engineering-team-cockpit": { clients: "analytics" },
  "secret-config-platform": { clients: "network", data: "cluster" },
  "devsecops-platform": { services: "cluster" },
  "senic-cloud-accounting": { clients: "analytics", services: "sheet" },
  "senic-billing": { services: "document" },
  "senic-pos": { clients: "screen", services: "parcels" },
  "construction-project-control": { clients: "phone", services: "servers" },
};

export function zones(props: DiagramProps): Zone[] {
  const { project, locale } = props;
  const th = locale === "th";
  const lanes = lanesFor(props);
  if (project.slug === "iiot-machine-monitor") {
    return [
      { label: th ? "เครื่องจักร" : "Equipment", items: [lanes[0].items[0], "OPC UA"], model: "machine" },
      { label: th ? "เก็บข้อมูล" : "Edge collection", items: ["Python", "OPC UA collector"], model: "servers" },
      { label: th ? "ส่งต่อข้อมูล" : "Messaging", items: ["Message broker", "Kafka / MQTT"], model: "network" },
      { label: th ? "แสดงผล" : "Presentation", items: ["React", lanes[2].items[0]], model: "screen" },
    ];
  }
  if (project.slug === "data-lakehouse") {
    const byRole = { external: "database", services: "servers", data: "cluster", edge: "gateway", clients: "analytics" } as const;
    return ["external","services","data","edge","clients"].map((key,i) => {
      const lane = lanes.find(l => l.icon === key)!;
      return { ...lane, label: (th ? ["แหล่งข้อมูล","ประมวลผล","จัดเก็บข้อมูล","การเข้าถึง","ผู้ใช้และช่องทาง"] :
        ["Sources","Processing","Storage","Access","Consumers"])[i], model: byRole[lane.icon] };
    });
  }
  if (project.tier === 1) {
    const models = { clients: "screen", edge: "gateway", services: "servers", data: "database", external: "network" } as const;
    return lanes.map(lane => ({ ...lane,
      label: th && lane.icon === "edge" ? "ทางเข้าระบบ" : th && lane.icon === "data" ? "ข้อมูลและข้อความ" : lane.label,
      model: caseStudyModels[project.slug]?.[lane.icon] ?? models[lane.icon] }));
  }
  const illustrations = catalogueModels[project.slug];
  return lanes.map((lane,i) => ({...lane, model: illustrations[i]}));
}

const esc = (value: string) => value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
const segmenter = new Intl.Segmenter("th", {granularity:"word"});
function units(s: string) {
  return Array.from(s).reduce((n,c) => n + (/\p{Mark}/u.test(c) ? 0 : /[ilI.,:; '()|]/.test(c) ? .32 : /[MW@%]/.test(c) ? .95 : /[A-Zก-ฮ]/.test(c) ? .72 : .57),0);
}
function wrap(s: string, max: number) {
  const lines: string[] = [];
  let line = "";
  for (const {segment} of segmenter.segment(s)) {
    if (line && units(line+segment)>max) {
      lines.push(line.trim());
      line = "";
    }
    line += segment;
  }
  if (line.trim()) lines.push(line.trim());
  return lines.map((part,i) => (lines[i-1]?.endsWith("(") ? "(" : "") + part.replace(/ *\($/, ""));
}

const text = (x:number,y:number,s:string,size:number,color="#edf7ff",weight=400,center=false) =>
  `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${weight}" text-anchor="${center?"middle":"start"}">${esc(s)}</text>`;
const cyan = "#68e5ff";
const amber = "#ffbd62";
const white = "#f0f8ff";

export function presentation(props: DiagramProps) {
  const {project,locale} = props;
  const th = locale === "th";
  const flow = project.tier === 2;
  const stages = zones(props);
  const width = 1820/stages.length;
  const title = project.title[locale];
  const summary = project.summary[locale];
  const subtitle = flow ? (th?"ลำดับการทำงาน":"WORKFLOW") : (th?"องค์ประกอบระบบ":"SYSTEM COMPONENTS");
  const panels = stages.map(({items,label,model}, i) => {
    const w = width-24;
    const x = 50+i*width+12;
    const center = w/2;
    const accent = i === Math.floor(stages.length/2) ? amber : cyan;
    const size = flow ? 32 : 22;
    const lines = items.map(s=>wrap(s,(w-64)/size));
    const rows = lines.reduce((n,l)=>n+l.length,0);
    const gap = Math.min(19,Math.max(5,(253-rows*29)/items.length));
    const step = Math.min(size+10, (260-gap*(items.length-1))/rows);
    let y = flow ? 510 : 420;
    const list = lines.map((line,j)=>{
      const start = y;
      y += line.length*step+gap;
      return `${j ? `<path d="M24 ${start-step+7-gap/2}H${w-24}" stroke="#25425b"/>` : ""}
        <circle cx="28" cy="${start-8}" r="4" fill="${accent}"/>
        ${line.map((s,k)=>text(45,start+k*step,s,Math.min(size,step*.79),white)).join("")}`;
    }).join("");
    return `<g transform="translate(${x} 196)">
      <rect width="${w}" height="664" rx="20" fill="url(#panel)" stroke="#294f6b" stroke-width="2"/>
      <rect width="${w}" height="${flow?448:374}" rx="20" fill="url(#grid)"/>
      <rect x="20" y="20" width="48" height="44" rx="10" fill="#081c31" stroke="${accent}"/>
      ${text(44,51,"0"+(i+1),24,accent,700,true)}
      ${text(83,51,label,Math.min(28,(w-98)/units(label)),white,700)}
      <path d="M22 84H${w-22}" stroke="#30506c"/>
      <g transform="translate(${center} ${flow?335:276}) scale(${flow?1.52:1.14})">${isometric(model)}</g>
      <path d="M22 ${flow?448:374}H${w-22}" stroke="#345974"/>
      <path d="M22 ${flow?448:374}h54" stroke="${accent}" stroke-width="4"/>
      ${list}
    </g>`;
  }).join("");
  const links = stages.slice(1).map((_,i)=>{
    const length = width/2-(flow?184:136);
    const color = flow ? amber : cyan;
    const d = `M${-length} 0H${length}`;
    return `<g transform="translate(${50+(i+1)*width} ${flow?517:462})" fill="${color}">
      <path d="${d}" stroke="${color}" stroke-width="9" filter="url(#blur)"/>
      <path d="${d}" stroke="${color}" stroke-width="3"/>
      <circle cx="${-length}" r="5"/>
      ${flow ? `<path d="M${length} 0l-17 -10v20Z"/>` : `<circle cx="${length}" r="5"/>`}
    </g>`;
  }).join("");
  const stack = project.stack.join("   ·   ");
  const stackLines = wrap(stack, 1570/23);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080" lang="${locale}" font-family="Arial, Noto Sans Thai, sans-serif">
    <title>${esc(title)}</title><desc>${esc(summary)}</desc>
    <defs>${gradients()}
      <filter id="blur" x="-50%" y="-50%" width="200%" height="200%" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="7"/></filter>
      <pattern id="grid" width="76" height="36" patternUnits="userSpaceOnUse">
        <path d="M0 0L76 36M76 0L0 36" stroke="#4db3dc" opacity=".12" fill="none"/>
        <circle cx="38" cy="18" r="1.6" fill="#56cfff" opacity=".32"/>
      </pattern>
    </defs>
    <rect width="1920" height="1080" fill="url(#backdrop)"/>
    <path d="M64 49h45" stroke="${cyan}" stroke-width="6"/>
    ${text(127,56,"SOFTWARE ARCHITECTURE   /   "+domainById(project.domain).name[locale],23,cyan,700)}
    ${text(64,132,title,Math.min(57,1780/units(title)),white,700)}
    ${text(1570,56,subtitle,22,flow?amber:cyan,700)}
    <path d="M64 164H1856" stroke="#285274" stroke-width="2"/>
    ${panels}${links}
    ${wrap(summary,1780/25).map((s,i)=>text(64,912+i*34,s,25,"#deefff")).join("")}
    <path d="M64 971H1856" stroke="#30546e"/>
    ${text(64,1025,th?"เทคโนโลยี":"TECH STACK",22,cyan,700)}
    ${stackLines.map((s,i)=>text(260,1025-(stackLines.length-1)*16+i*32,s,23,white)).join("")}
  </svg>`;
}

// Text-free card artwork keeps labels readable in the full diagram on small screens.
const coverModels: Record<string, [Model, Model, Model]> = {
  "enterprise-back-office-portal": ["screen", "gateway", "cluster"],
  "manufacturing-execution-system": ["machine", "servers", "analytics"],
  "factory-performance-monitor": ["machine", "analytics", "database"],
  "warehouse-control-system": ["phone", "parcels", "cluster"],
  "export-shipping-platform": ["document", "parcels", "network"],
  "procurement-control-tower": ["parcels", "analytics", "processor"],
  "ai-tax-invoice-capture": ["document", "processor", "cluster"],
  "audit-capa-qms": ["phone", "document", "gateway"],
  "enterprise-risk-intelligence": ["database", "analytics", "processor"],
  "claims-complaints-platform": ["document", "servers", "network"],
  "annual-performance-evaluation": ["screen", "document", "database"],
  "engineering-team-cockpit": ["network", "analytics", "cluster"],
  "secret-config-platform": ["servers", "gateway", "database"],
  "devsecops-platform": ["gateway", "cluster", "network"],
  "data-lakehouse": ["database", "cluster", "analytics"],
  "senic-cloud-accounting": ["document", "analytics", "database"],
  "senic-billing": ["database", "document", "screen"],
  "senic-pos": ["parcels", "screen", "database"],
  "construction-project-control": ["document", "analytics", "servers"],
  "iiot-machine-monitor": ["machine", "network", "screen"],
};

export function projectArt(project: DiagramProps["project"]) {
  const models = coverModels[project.slug] ?? catalogueModels[project.slug];
  const accent = project.tier === 1 ? "#50e1ff" : "#ffba52";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 400" width="840" height="400">
    <title>${esc(project.title.en)}</title>
    <defs>${gradients()}
      <filter id="blur" filterUnits="userSpaceOnUse" x="-250" y="-150" width="1400" height="700"><feGaussianBlur stdDeviation="8"/></filter>
      <pattern id="mesh" width="84" height="40" patternUnits="userSpaceOnUse">
        <path d="M0 0L84 40M84 0L0 40" stroke="#59c6fc" opacity=".14"/>
        <circle cx="42" cy="20" r="1.8" fill="#36adf9" opacity=".5"/>
      </pattern>
      <radialGradient id="halo"><stop stop-color="#165283"/><stop offset="1" stop-color="#051426"/></radialGradient>
    </defs>
    <rect width="840" height="400" fill="url(#halo)"/>
    <rect width="840" height="400" fill="url(#mesh)"/>
    <g fill="none" stroke="${accent}" stroke-linejoin="round">
      <path d="M125 273L420 136 715 273" stroke-width="10" filter="url(#blur)"/>
      <path d="M125 273L420 136 715 273" stroke-width="4"/>
      <path d="M125 273L420 365 715 273" stroke-width="2" stroke-dasharray="8 9" opacity=".6"/>
    </g>
    <g transform="translate(420 201) scale(1.21)">${isometric(models[1])}</g>
    <g transform="translate(141 266) scale(.94)">${isometric(models[0])}</g>
    <g transform="translate(699 266) scale(.94)">${isometric(models[2])}</g>
  </svg>`;
}
