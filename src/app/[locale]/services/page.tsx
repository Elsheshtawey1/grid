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
          <div className="lg:col-span-5">
            <SectionHeading
              label={copy.intro.label}
              title={<span id="services-intro">{copy.intro.statement}</span>}
              titleClassName="text-[clamp(1.6rem,1.1rem+1.6vw,2.4rem)]"
            />
          </div>
          <div className="lg:col-span-7 lg:pt-12">
            <p className="body-copy max-w-2xl text-[0.9375rem] md:text-base">{copy.intro.body}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="services-pillars" className="relative overflow-hidden bg-navy py-20 text-white lg:py-24">
        <div aria-hidden className="arch-grid-dark pointer-events-none absolute inset-0 opacity-60" />
        <GridLines />
        <div className="shell relative">
          <SectionHeading
            tone="dark"
            label={copy.pillarsLabel}
            title={<span id="services-pillars">{copy.pillarsTitle}</span>}
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.id} delay={index * 0.08}>
                <article
                  id={pillar.id}
                  className="relative flex h-full flex-col border border-white/12 bg-white/[0.04] p-8 transition-colors duration-300 hover:border-gold/60 hover:bg-white/[0.06] lg:p-10"
                >
                  <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-gold" />
                  <span
                    className="inline-flex h-8 w-8 items-center justify-center border border-gold/40 font-display text-xs font-semibold text-gold"
                    dir="ltr"
                  >
                    {pillar.index}
                  </span>
                  <h3 className="mt-6 text-xl font-semibold lg:text-2xl">{pillar.title[locale]}</h3>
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

          <div className="mt-12 divide-y divide-line border border-line bg-white">
            {supplyLines.map((line) => {
              const brands = brandsFor(line.categoryId);
              return (
                <article
                  key={line.id}
                  id={line.id}
                  className="group relative grid gap-5 p-6 transition-colors duration-300 hover:bg-mist/45 sm:p-8 lg:grid-cols-12 lg:gap-8"
                >
                  <span
                    aria-hidden
                    className="absolute inset-y-0 start-0 w-[3px] origin-top scale-y-0 bg-gold transition-transform duration-300 group-hover:scale-y-100"
                  />
                  <div className="lg:col-span-1">
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center border border-line bg-mist/60 font-display text-sm font-semibold text-navy transition-colors duration-300 group-hover:border-gold group-hover:bg-navy group-hover:text-gold"
                      dir="ltr"
                    >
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
                    <h4 className="eyebrow text-navy/50">{copy.brandsTitle}</h4>
                    <ul className="mt-3.5 flex flex-wrap gap-1.5">
                      {brands.map((brand) => (
                        <li key={brand.name}>
                          <Link
                            href={`${localePath(locale, "/brands")}#${line.categoryId}`}
                            className="inline-block border border-line bg-mist/50 px-2.5 py-1 text-[0.6875rem] font-medium text-navy/80 transition-colors duration-200 hover:border-gold hover:bg-navy hover:text-white"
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

          <p className="mt-8 flex items-start gap-3 border border-line bg-mist/50 p-4 text-xs leading-relaxed text-body">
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
