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
          <div className="lg:col-span-5 lg:pt-12">
            <p className="body-copy max-w-xl text-[0.9375rem] md:text-base">{copy.intro.body}</p>
            <p className="mt-5 inline-flex items-center gap-2 border border-line bg-mist/70 px-3.5 py-1.5 text-xs font-semibold text-navy" dir="ltr">
              {allBrands.length} {copy.countLabel}
            </p>
          </div>
        </div>
      </section>

      <nav aria-label={copy.header.title} className="border-y border-line bg-mist/70 py-4">
        <div className="shell flex flex-wrap items-center gap-2">
          {brandCategories.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="inline-flex items-center gap-2 border border-line bg-white px-3.5 py-2 text-xs font-medium text-navy transition-colors duration-200 hover:border-gold hover:bg-navy hover:text-white"
            >
              <span className="font-display text-[0.6875rem] font-semibold text-gold" dir="ltr">
                {category.index}
              </span>
              <span>{category.title[locale]}</span>
            </a>
          ))}
        </div>
      </nav>

      <div className="bg-white pb-20 lg:pb-24">
        {brandCategories.map((category) => (
          <section
            key={category.id}
            id={category.id}
            aria-labelledby={`brand-category-${category.id}`}
            className="border-t border-line py-14 first:border-t-0 lg:py-16"
          >
            <div className="shell">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <h2 id={`brand-category-${category.id}`} className="flex items-center gap-3.5">
                  <span
                    className="inline-flex h-8 w-8 items-center justify-center border border-line bg-mist/70 font-display text-xs font-semibold text-gold"
                    dir="ltr"
                  >
                    {category.index}
                  </span>
                  <span className="text-xl font-semibold text-navy lg:text-2xl">
                    {category.title[locale]}
                  </span>
                </h2>
                <span className="text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-body rtl:tracking-normal">
                  {category.brands.length} {copy.countLabel}
                </span>
              </div>

              <ul className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {category.brands.map((brand, index) => (
                  <li key={`${category.id}-${brand.name}`} className="flex">
                    <Reveal
                      delay={Math.min(index, 6) * 0.04}
                      className="group relative flex h-full w-full flex-col items-center justify-center border border-line bg-white px-4 py-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/75 hover:shadow-[0_12px_28px_rgba(16,43,73,0.07)]"
                    >
                      <span
                        aria-hidden
                        className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100 rtl:origin-right"
                      />
                      <span className="relative block h-11 w-full max-w-[8.5rem]">
                        <Image
                          src={brand.logo}
                          alt={`${brand.name} logo`}
                          fill
                          sizes="(min-width: 1280px) 11rem, (min-width: 640px) 22vw, 40vw"
                          className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </span>
                      <span className="mt-4 text-center text-[0.6875rem] font-medium leading-tight tracking-[0.06em] text-body transition-colors duration-300 group-hover:text-navy rtl:tracking-normal">
                        {brand.name}
                      </span>
                    </Reveal>
                  </li>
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
