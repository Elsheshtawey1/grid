import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ActionLink } from "@/components/ui/ActionLink";
import { processSteps } from "@/content/process";
import { localePath, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/dictionaries";

export function ProcessTeaser({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const copy = dict.home.process;

  return (
    <section aria-labelledby="process-heading" className="bg-white py-20 lg:py-28">
      <div className="shell">
        <SectionHeading
          label={copy.label}
          title={<span id="process-heading">{copy.title}</span>}
          body={copy.body}
          action={
            <ActionLink href={localePath(locale, "/how-we-work")} variant="outline-dark">
              {dict.cta.viewProcess}
            </ActionLink>
          }
        />

        <div className="relative mt-14">
          <div aria-hidden className="absolute inset-x-0 top-6 hidden h-px bg-line lg:block" />

          <ol className="grid gap-6 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
            {processSteps.map((step, index) => (
              <li key={step.index} className="flex">
                <Reveal
                  delay={index * 0.06}
                  className="group relative flex h-full w-full flex-col border border-line bg-white p-6 transition-all duration-300 hover:border-gold/70 hover:shadow-[0_12px_30px_rgba(16,43,73,0.06)] lg:border-0 lg:bg-transparent lg:p-0 lg:hover:shadow-none"
                >
                  <div className="relative z-10 flex items-center gap-3">
                    <span
                      className="flex h-12 w-12 shrink-0 items-center justify-center border border-line bg-white font-display text-base font-semibold text-navy transition-colors duration-300 group-hover:border-gold group-hover:bg-navy group-hover:text-gold"
                      dir="ltr"
                    >
                      {step.index}
                    </span>
                    <span aria-hidden className="h-[2px] w-6 bg-gold lg:hidden" />
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-navy transition-colors duration-300 group-hover:text-navy-mid">
                    {step.title[locale]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{step.description[locale]}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
