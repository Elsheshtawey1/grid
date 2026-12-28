import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GridLines } from "@/components/ui/GridLines";
import { CtaBand } from "@/components/contact/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { commitments, processSteps } from "@/content/process";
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
    path: "/how-we-work",
    title: dict.meta.process.title,
    description: dict.meta.process.description,
    ogPage: "process",
  });
}

export default async function HowWeWorkPage({ params }: PageProps) {
  const locale = assertLocale((await params).locale);
  const dict = getDictionary(locale);
  const copy = dict.process;

  return (
    <>
      <PageHeader
        locale={locale}
        dict={dict}
        label={copy.header.label}
        title={copy.header.title}
        number={copy.header.number}
        current={dict.nav.process}
      />

      <section aria-labelledby="process-intro" className="bg-white py-20 lg:py-24">
        <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              label={copy.intro.label}
              title={<span id="process-intro">{copy.intro.statement}</span>}
              titleClassName="text-[clamp(1.6rem,1.1rem+1.6vw,2.4rem)]"
            />
          </div>
          <div className="lg:col-span-5 lg:pt-12">
            <p className="body-copy max-w-xl text-[0.9375rem] md:text-base">{copy.intro.body}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="process-timeline" className="bg-white pb-20 lg:pb-24">
        <div className="shell">
          <h2 id="process-timeline" className="eyebrow text-navy/60">
            {copy.timelineLabel}
          </h2>

          <ol className="relative mt-10 max-w-3xl space-y-5">
            <span
              aria-hidden
              className="absolute bottom-8 start-6 top-8 hidden w-px bg-line sm:block"
            />
            {processSteps.map((step, index) => (
              <li key={step.index} className="flex">
                <Reveal delay={index * 0.05} className="group relative flex w-full gap-5 sm:gap-8">
                  <span
                    className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center border border-gold/40 bg-navy font-display text-sm font-semibold text-gold transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-navy"
                    dir="ltr"
                  >
                    {step.index}
                  </span>
                  <div className="flex-1 border border-line bg-white p-6 transition-all duration-300 group-hover:border-navy/25 group-hover:shadow-[0_10px_28px_rgba(16,43,73,0.06)] sm:p-7">
                    <h3 className="text-lg font-semibold text-navy md:text-xl">{step.title[locale]}</h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-body">
                      {step.description[locale]}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="process-commitments" className="relative overflow-hidden bg-navy py-20 text-white lg:py-24">
        <div aria-hidden className="arch-grid-dark pointer-events-none absolute inset-0 opacity-60" />
        <GridLines />
        <div className="shell relative">
          <SectionHeading
            tone="dark"
            label={copy.commitmentsLabel}
            title={<span id="process-commitments">{copy.commitmentsTitle}</span>}
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
            {commitments.map((commitment, index) => (
              <Reveal key={commitment.id} delay={index * 0.06}>
                <article className="group relative h-full border border-white/12 bg-white/[0.04] p-7 transition-all duration-300 hover:border-gold/50 hover:bg-white/[0.07] lg:p-8">
                  <span aria-hidden className="absolute inset-y-0 start-0 w-[3px] bg-gold" />
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-lg font-semibold text-white">{commitment.title[locale]}</h3>
                    <span className="font-display text-xs font-semibold text-gold" dir="ltr">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">
                    {commitment.description[locale]}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand locale={locale} dict={dict} />

      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: dict.nav.home, path: "" },
          { name: dict.nav.process, path: "/how-we-work" },
        ])}
      />
    </>
  );
}
