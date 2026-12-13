import type { Metadata } from "next";
import Image from "next/image";
import { getDictionary } from "@/content/i18n";
import { education, experience, profile, skillGroups } from "@/content/profile";
import { pageMetadata } from "@/lib/seo";
import { assertLocale, formatPeriod, t } from "@/lib/locale";
import { withBasePath } from "@/lib/site";
import { BulletList, Container, StackList } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const locale = assertLocale((await params).locale);
  const dict = getDictionary(locale);
  return pageMetadata({ locale, path: "about", title: dict.about.title, description: t(profile.summary, locale) });
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const locale = assertLocale((await params).locale);
  const dict = getDictionary(locale);

  return (
    <Container className="py-12 sm:py-16">
      <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{dict.about.title}</h1>
          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed">
            {profile.about.map((para) => (
              <p key={para.en}>{t(para, locale)}</p>
            ))}
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <Image
            src={withBasePath("/images/profile.jpg")}
            alt={`${t(profile.name, locale)} — ${t(profile.headline, locale)}`}
            width={224}
            height={224}
            priority
            className="h-44 w-44 rounded-full object-cover shadow-lg ring-2 ring-accent/40 sm:h-52 sm:w-52"
          />
        </div>
      </div>

      <section aria-labelledby="skills-h" className="mt-12">
        <h2 id="skills-h" className="text-2xl font-semibold">{dict.about.skillsTitle}</h2>
        <dl className="mt-6 grid gap-4 md:grid-cols-2">
          {skillGroups.map((g) => (
            <div key={g.name.en} className="rounded-xl border border-border bg-surface p-5">
              <dt className="font-semibold">{t(g.name, locale)}</dt>
              <dd className="mt-3">
                <StackList items={g.items} label={t(g.name, locale)} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="exp-h" className="mt-12">
        <h2 id="exp-h" className="text-2xl font-semibold">{dict.about.experienceTitle}</h2>
        <ol className="mt-6 space-y-4">
          {experience.map((e) => (
            <li key={e.company.en + e.period.from} className="rounded-xl border border-border bg-surface p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-semibold">
                  {t(e.role, locale)} · {t(e.company, locale)}
                </h3>
                <span className="text-sm text-muted">{formatPeriod(e.period, locale)}</span>
              </div>
              <div className="mt-3 text-sm">
                <BulletList items={e.points.map((p) => t(p, locale))} />
              </div>
            </li>
          ))}
        </ol>
      </section>

      {education.length > 0 && (
        <section aria-labelledby="edu-h" className="mt-12">
          <h2 id="edu-h" className="text-2xl font-semibold">{dict.about.educationTitle}</h2>
          <div className="mt-6">
            <BulletList items={education.map((e) => t(e, locale))} />
          </div>
        </section>
      )}
    </Container>
  );
}
