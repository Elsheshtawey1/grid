import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { VisionMission } from "@/components/home/VisionMission";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GridLines } from "@/components/ui/GridLines";
import { CtaBand } from "@/components/contact/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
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
    path: "/about",
    title: dict.meta.about.title,
    description: dict.meta.about.description,
    ogPage: "about",
  });
}

export default async function AboutPage({ params }: PageProps) {
  const locale = assertLocale((await params).locale);
  const dict = getDictionary(locale);
  const copy = dict.about;

  return (
    <>
      <PageHeader
        locale={locale}
        dict={dict}
        label={copy.header.label}
        title={copy.header.title}
        number={copy.header.number}
        current={dict.nav.about}
      />

      <section aria-labelledby="about-intro" className="bg-white py-20 lg:py-28">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading label={copy.intro.label} title={<span id="about-intro">{dict.nav.about}</span>} />
          </div>
          <div className="lg:col-span-8">
            <Reveal>
              <p className="display text-[clamp(1.55rem,1.05rem+1.8vw,2.6rem)] text-navy">
                {copy.intro.statement}
              </p>
            </Reveal>
            <div className="mt-8 space-y-5">
              {copy.intro.body.map((paragraph, index) => (
                <Reveal key={index} delay={0.06 * index}>
                  <p className="body-copy max-w-2xl text-[0.9375rem] md:text-base">{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <VisionMission dict={dict} />

      <section aria-labelledby="about-values" className="relative overflow-hidden bg-navy py-20 text-white lg:py-28">
        <div aria-hidden className="arch-grid-dark pointer-events-none absolute inset-0 opacity-60" />
        <GridLines />
        <div className="shell relative">
          <SectionHeading
            tone="dark"
            label={copy.values.label}
            title={<span id="about-values">{copy.values.title}</span>}
            className="max-w-3xl"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3 lg:gap-8">
            {copy.values.items.map((item, index) => (
              <Reveal key={item.index} delay={index * 0.08}>
                <div className="group relative h-full border border-white/12 bg-white/[0.03] p-7 transition-all duration-300 hover:border-gold/50 hover:bg-white/[0.06] lg:p-8">
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100 rtl:origin-right"
                  />
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl font-semibold text-gold" dir="ltr">
                      {item.index}
                    </span>
                    <span aria-hidden className="h-2 w-2 bg-white/15 transition-colors duration-300 group-hover:bg-gold" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="about-registration" className="border-t border-line bg-mist py-20 lg:py-24">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              label={copy.registration.label}
              title={<span id="about-registration">{copy.registration.title}</span>}
            />
            <p className="mt-5 text-sm leading-relaxed text-body">{copy.registration.body}</p>
          </div>
          <div className="lg:col-span-8">
            <dl className="grid gap-4 sm:grid-cols-3">
              {copy.registration.items.map((item) => (
                <div
                  key={item.label}
                  className="relative border border-line bg-white p-6 transition-colors duration-300 hover:border-navy/25"
                >
                  <span aria-hidden className="absolute inset-x-0 top-0 h-[2px] bg-gold" />
                  <dt className="eyebrow text-body">{item.label}</dt>
                  <dd className="mt-3 font-display text-lg font-semibold text-navy">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <CtaBand locale={locale} dict={dict} />

      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: dict.nav.home, path: "" },
          { name: dict.nav.about, path: "/about" },
        ])}
      />
    </>
  );
}
