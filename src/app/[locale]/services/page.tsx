import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GridLines } from "@/components/ui/GridLines";
import { CtaBand } from "@/components/contact/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { pillars, supplyLines } from "@/content/services";
import { brandCategories } from "@/content/brands";
import { getDictionary } from "@/dictionaries";
import { assertLocale } from "@/lib/page";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { localePath } from "@/lib/i18n";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = assertLocale((await params).locale);
  const dict = getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: "/services",
    title: dict.meta.services.title,
    description: dict.meta.services.description,
    ogPage: "services",
  });
}

export default async function ServicesPage({ params }: PageProps) {
  const locale = assertLocale((await params).locale);
  const dict = getDictionary(locale);
  const copy = dict.services;

  const brandsFor = (categoryId: string) =>
    brandCategories.find((category) => category.id === categoryId)?.brands ?? [];

  return (
    <>
      <PageHeader
        locale={locale}
        dict={dict}
        label={copy.header.label}
        title={copy.header.title}
        number={copy.header.number}
        current={dict.nav.services}
      />

      <section aria-labelledby="services-intro" className="bg-white py-20 lg:py-24">
        <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading label={copy.intro.label} title={<span id="services-intro">{copy.intro.statement}</span>} titleClassName="text-[clamp(1.6rem,1.1rem+1.6vw,2.4rem)]" />
          </div>
          <div className="lg:col-span-8 lg:pt-14">
            <p className="body-copy max-w-2xl text-[0.9375rem] md:text-base">{copy.intro.body}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="services-pillars" className="relative overflow-hidden bg-navy py-20 text-white lg:py-24">
        <GridLines />
        <div className="shell relative">
          <SectionHeading
            tone="dark"
            label={copy.pillarsLabel}
            title={<span id="services-pillars">{copy.pillarsTitle}</span>}
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.id} delay={index * 0.08}>
                <article
                  id={pillar.id}
                  className="flex h-full flex-col border-t-2 border-gold bg-navy-mid/60 p-8 lg:p-10"
                >
                  <span className="font-display text-sm font-semibold text-gold" dir="ltr">
                    {pillar.index}
                  </span>
                  <h3 className="mt-5 text-xl font-semibold lg:text-2xl">{pillar.title[locale]}</h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/65">
                    {pillar.description[locale]}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="services-supply" className="bg-white py-20 lg:py-24">
        <div className="shell">
          <SectionHeading
            label={copy.supplyLabel}
            title={<span id="services-supply">{copy.supplyTitle}</span>}
            body={copy.supplyBody}
          />

          <div className="mt-12 border-t border-line">
            {supplyLines.map((line) => {
              const brands = brandsFor(line.categoryId);
              return (
                <article
                  key={line.id}
                  id={line.id}
                  className="grid gap-5 border-b border-line py-10 lg:grid-cols-12 lg:gap-8"
                >
                  <div className="lg:col-span-1">
                    <span className="font-display text-xl font-semibold text-gold" dir="ltr">
                      {line.index}
                    </span>
                  </div>
                  <div className="lg:col-span-4">
                    <h3 className="text-xl font-semibold text-navy lg:text-2xl">{line.title[locale]}</h3>
                  </div>
                  <div className="lg:col-span-4">
                    <p className="text-sm leading-relaxed text-body">{line.description[locale]}</p>
                  </div>
                  <div className="lg:col-span-3">
                    <h4 className="eyebrow text-navy/40">{copy.brandsTitle}</h4>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {brands.map((brand) => (
                        <li key={brand.name}>
                          <Link
                            href={`${localePath(locale, "/brands")}#${line.categoryId}`}
                            className="inline-block border border-line px-2.5 py-1 text-[0.6875rem] text-body transition-colors duration-300 hover:border-gold hover:text-navy"
                          >
                            {brand.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-8 flex items-start gap-3 text-xs leading-relaxed text-body">
            <ArrowUpRight aria-hidden className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
            {copy.note}
          </p>
        </div>
      </section>

      <CtaBand locale={locale} dict={dict} />

      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: dict.nav.home, path: "" },
          { name: dict.nav.services, path: "/services" },
        ])}
      />
    </>
  );
}
