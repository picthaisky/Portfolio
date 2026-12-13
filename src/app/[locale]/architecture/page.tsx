import type { Metadata } from "next";
import { getDictionary } from "@/content/i18n";
import { deliveryProcess, principles, referenceLayers } from "@/content/approach";
import { pageMetadata } from "@/lib/seo";
import { assertLocale, t } from "@/lib/locale";
import { Container, StackList } from "@/components/ui";
import { DeliveryPipelineDiagram, ReferenceArchitectureDiagram } from "@/components/ArchitectureVisuals";

export async function generateMetadata({ params }: PageProps<"/[locale]/architecture">): Promise<Metadata> {
  const locale = assertLocale((await params).locale);
  const dict = getDictionary(locale);
  return pageMetadata({ locale, path: "architecture", title: dict.architecture.title, description: dict.architecture.intro });
}

export default async function ArchitecturePage({ params }: PageProps<"/[locale]/architecture">) {
  const locale = assertLocale((await params).locale);
  const dict = getDictionary(locale);
  const a = dict.architecture;

  return (
    <Container className="py-12 sm:py-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{a.title}</h1>
      <p className="mt-3 max-w-3xl text-muted">{a.intro}</p>

      <section aria-labelledby="ref-h" className="mt-12">
        <h2 id="ref-h" className="text-2xl font-semibold">{a.referenceTitle}</h2>
        <ReferenceArchitectureDiagram locale={locale} />
        <ol className="mt-6 space-y-3">
          {referenceLayers.map((layer) => (
            <li key={layer.name.en} className="grid gap-3 rounded-xl border border-border bg-surface p-5 md:grid-cols-[14rem_1fr]">
              <div>
                <h3 className="font-semibold text-accent">{t(layer.name, locale)}</h3>
              </div>
              <div>
                <p className="text-sm">{t(layer.description, locale)}</p>
                <div className="mt-3">
                  <StackList items={layer.tech} label={dict.common.stack} />
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="pr-h" className="mt-12">
        <h2 id="pr-h" className="text-2xl font-semibold">{a.principlesTitle}</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {principles.map((p) => (
            <li key={p.title.en} className="rounded-xl border border-border bg-surface p-5">
              <h3 className="font-semibold">{t(p.title, locale)}</h3>
              <p className="mt-2 text-sm text-muted">{t(p.body, locale)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="proc-h" className="mt-12">
        <h2 id="proc-h" className="text-2xl font-semibold">{a.processTitle}</h2>
        <DeliveryPipelineDiagram locale={locale} />
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {deliveryProcess.map((step, i) => (
            <li key={step.title.en} className="rounded-xl border border-border bg-surface p-5">
              <p className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 font-semibold">{t(step.title, locale)}</h3>
              <p className="mt-2 text-sm text-muted">{t(step.body, locale)}</p>
            </li>
          ))}
        </ol>
      </section>
    </Container>
  );
}
