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

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.id} delay={index * 0.08}>
              <Link
                href={`${servicesHref}#${pillar.id}`}
                className="group flex h-full flex-col border-t-2 border-gold bg-navy p-8 text-white transition-colors duration-500 hover:bg-navy-mid lg:p-10"
              >
                <span className="font-display text-sm font-semibold text-gold" dir="ltr">
                  {pillar.index}
                </span>
                <h3 className="mt-5 text-xl font-semibold lg:text-2xl">{pillar.title[locale]}</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60">
                  {pillar.description[locale]}
                </p>
                <span className="mt-8 inline-flex items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-white/50 transition-colors duration-300 group-hover:text-gold rtl:tracking-normal">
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
          <div className="flex items-baseline justify-between gap-6">
            <h3 className="eyebrow text-navy/60">{dict.services.supplyLabel}</h3>
            <span className="text-[0.6875rem] uppercase tracking-[0.18em] text-body rtl:tracking-normal">
              {dict.services.supplyTitle}
            </span>
          </div>

          <ul className="mt-6 border-t border-line">
            {supplyLines.map((line) => (
              <li key={line.id}>
                <Link
                  href={`${servicesHref}#${line.id}`}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 border-b border-line py-6 transition-colors duration-300 hover:bg-mist/70 md:grid-cols-[4rem_1fr_auto] md:gap-8 md:px-2"
                >
                  <span
                    className="font-display text-base font-semibold text-navy/25 transition-colors duration-300 group-hover:text-gold md:text-xl"
                    dir="ltr"
                  >
                    {line.index}
                  </span>
                  <span>
                    <span className="block text-lg font-semibold text-navy md:text-xl">
                      {line.title[locale]}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-body">
                      {line.description[locale]}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="h-5 w-5 text-navy/20 transition-all duration-300 group-hover:text-gold rtl:-scale-x-100"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
