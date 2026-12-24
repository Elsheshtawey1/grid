import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/contact/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { brandCategories, allBrands } from "@/content/brands";
import { getDictionary } from "@/dictionaries";
import { assertLocale } from "@/lib/page";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = assertLocale((await params).locale);
  const dict = getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: "/brands",
    title: dict.meta.brands.title,
    description: dict.meta.brands.description,
    ogPage: "brands",
  });
}

export default async function BrandsPage({ params }: PageProps) {
  const locale = assertLocale((await params).locale);
  const dict = getDictionary(locale);
  const copy = dict.brands;

  return (
    <>
      <PageHeader
        locale={locale}
        dict={dict}
        label={copy.header.label}
        title={copy.header.title}
        number={copy.header.number}
        current={dict.nav.brands}
      />

      <section aria-labelledby="brands-intro" className="bg-white py-20 lg:py-24">
        <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              label={copy.intro.label}
              title={<span id="brands-intro">{copy.intro.statement}</span>}
              titleClassName="text-[clamp(1.6rem,1.1rem+1.6vw,2.4rem)]"
            />
          </div>
          <div className="lg:col-span-5 lg:pt-14">
            <p className="body-copy max-w-xl text-[0.9375rem] md:text-base">{copy.intro.body}</p>
            <p className="mt-4 text-sm text-body" dir="ltr">
              {allBrands.length} {copy.countLabel}
            </p>
          </div>
        </div>
      </section>

      <div className="bg-white pb-20 lg:pb-24">
        {brandCategories.map((category) => (
          <section
            key={category.id}
            id={category.id}
            aria-labelledby={`brand-category-${category.id}`}
            className="border-t border-line py-14 first:border-t-0 lg:py-16"
          >
            <div className="shell">
              <div className="flex items-baseline justify-between gap-6">
                <h2 id={`brand-category-${category.id}`} className="flex items-baseline gap-4">
                  <span className="font-display text-sm font-semibold text-gold" dir="ltr">
                    {category.index}
                  </span>
                  <span className="text-xl font-semibold text-navy lg:text-2xl">
                    {category.title[locale]}
                  </span>
                </h2>
                <span className="text-[0.6875rem] uppercase tracking-[0.16em] text-body rtl:tracking-normal">
                  {category.brands.length} {copy.countLabel}
                </span>
              </div>

              <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {category.brands.map((brand, index) => (
                  <Reveal key={`${category.id}-${brand.name}`} delay={Math.min(index, 6) * 0.04}>
                    <li className="group flex h-full flex-col items-center justify-center border border-line bg-white px-4 py-7 transition-colors duration-300 hover:border-gold/70">
                      <span className="relative block h-11 w-full max-w-[8.5rem]">
                        <Image
                          src={brand.logo}
                          alt={`${brand.name} logo`}
                          fill
                          sizes="(min-width: 1280px) 11rem, (min-width: 640px) 22vw, 40vw"
                          className="object-contain"
                        />
                      </span>
                      <span className="mt-4 text-center text-[0.625rem] uppercase leading-tight tracking-[0.1em] text-body rtl:tracking-normal">
                        {brand.name}
                      </span>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        ))}

        <div className="shell mt-6">
          <p className="border-t border-line pt-6 text-xs leading-relaxed text-body">{copy.note}</p>
        </div>
      </div>

      <CtaBand locale={locale} dict={dict} />

      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: dict.nav.home, path: "" },
          { name: dict.nav.brands, path: "/brands" },
        ])}
      />
    </>
  );
}
