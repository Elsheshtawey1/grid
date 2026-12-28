import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ActionLink } from "@/components/ui/ActionLink";
import { pillars, supplyLines } from "@/content/services";
import { localePath, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/dictionaries";

export function ServicesSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const copy = dict.home.services;
  const servicesHref = localePath(locale, "/services");

  return (
    <section aria-labelledby="services-heading" className="bg-white py-20 lg:py-28">
      <div className="shell">
        <SectionHeading
          label={copy.label}
          title={<span id="services-heading">{copy.title}</span>}
          body={copy.body}
          action={
            <ActionLink href={servicesHref} variant="outline-dark">
              {dict.cta.viewServices}
            </ActionLink>
          }
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:gap-8">
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.id} delay={index * 0.08}>
              <Link
                href={`${servicesHref}#${pillar.id}`}
                className="group relative flex h-full flex-col justify-between overflow-hidden border border-navy-mid bg-navy p-8 text-white transition-all duration-500 hover:-translate-y-0.5 hover:border-gold/70 hover:bg-navy-mid hover:shadow-[0_18px_40px_rgba(16,43,73,0.16)] lg:p-10"
              >
                <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-gold" />
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center border border-gold/40 font-display text-xs font-semibold text-gold" dir="ltr">
                      {pillar.index}
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="h-4 w-4 text-white/40 transition-all duration-300 group-hover:text-gold rtl:-scale-x-100"
                    />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold lg:text-2xl">{pillar.title[locale]}</h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/65">
                    {pillar.description[locale]}
                  </p>
                </div>
                <span className="mt-8 inline-flex items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-white/60 transition-colors duration-300 group-hover:text-gold rtl:tracking-normal">
                  {dict.nav.services}
                  <ArrowUpRight
                    aria-hidden
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 lg:mt-20">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="eyebrow text-navy/70">{dict.services.supplyLabel}</h3>
            <span className="text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-body rtl:tracking-normal">
              {dict.services.supplyTitle}
            </span>
          </div>

          <ul className="mt-6 divide-y divide-line border border-line bg-white">
            {supplyLines.map((line) => (
              <li key={line.id}>
                <Link
                  href={`${servicesHref}#${line.id}`}
                  className="group relative grid grid-cols-[2.75rem_1fr_auto] items-center gap-4 px-5 py-6 transition-colors duration-300 hover:bg-mist/70 md:grid-cols-[4.5rem_1fr_auto] md:gap-8 md:px-7"
                >
                  <span
                    aria-hidden
                    className="absolute inset-y-0 start-0 w-[3px] origin-top scale-y-0 bg-gold transition-transform duration-300 group-hover:scale-y-100"
                  />
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center border border-line bg-mist/60 font-display text-sm font-semibold text-navy/60 transition-colors duration-300 group-hover:border-gold group-hover:bg-navy group-hover:text-gold"
                    dir="ltr"
                  >
                    {line.index}
                  </span>
                  <span>
                    <span className="block text-lg font-semibold text-navy transition-colors duration-300 group-hover:text-navy-mid md:text-xl">
                      {line.title[locale]}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-body">
                      {line.description[locale]}
                    </span>
                  </span>
                  <span className="inline-flex h-9 w-9 items-center justify-center border border-transparent text-navy/30 transition-all duration-300 group-hover:border-line group-hover:bg-white group-hover:text-gold">
                    <ArrowUpRight aria-hidden className="h-4 w-4 rtl:-scale-x-100" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
