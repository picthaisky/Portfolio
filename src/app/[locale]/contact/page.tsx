import type { Metadata } from "next";
import { getDictionary } from "@/content/i18n";
import { websiteContactChannels } from "@/content/profile";
import { pageMetadata } from "@/lib/seo";
import { assertLocale, t } from "@/lib/locale";
import { Container } from "@/components/ui";
import { DownloadLinks } from "@/components/DownloadLinks";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const locale = assertLocale((await params).locale);
  const dict = getDictionary(locale);
  return pageMetadata({ locale, path: "contact", title: dict.contact.title, description: dict.contact.intro });
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const locale = assertLocale((await params).locale);
  const dict = getDictionary(locale);

  return (
    <Container className="py-12 sm:py-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{dict.contact.title}</h1>
      <p className="mt-3 max-w-3xl text-lg text-muted">{dict.contact.intro}</p>

      <section aria-labelledby="ch-h" className="mt-10">
        <h2 id="ch-h" className="text-xl font-semibold">{dict.contact.channels}</h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          {websiteContactChannels.map((c) => (
            <div key={c.id} className="rounded-xl border border-border bg-surface p-5">
              <dt className="text-sm text-muted">{t(c.label, locale)}</dt>
              <dd className="mt-1 font-medium break-all">
                {c.href ? (
                  <a href={c.href} rel="noopener" className="text-accent hover:underline">
                    {t(c.value, locale)}
                  </a>
                ) : (
                  t(c.value, locale)
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="doc-h" className="mt-10">
        <h2 id="doc-h" className="text-xl font-semibold">{dict.contact.documents}</h2>
        <div className="mt-4">
          <DownloadLinks locale={locale} dict={dict} />
        </div>
      </section>
    </Container>
  );
}
