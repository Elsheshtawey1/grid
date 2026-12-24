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

        <ol className="mt-14 grid gap-x-8 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
          {processSteps.map((step, index) => (
            <Reveal key={step.index} delay={index * 0.06}>
              <li className="relative border-t border-line pt-6">
                <span aria-hidden className="absolute -top-px start-0 h-[2px] w-10 bg-gold" />
                <span className="font-display text-2xl font-semibold text-navy/25" dir="ltr">
                  {step.index}
                </span>
                <h3 className="mt-3 text-base font-semibold text-navy">{step.title[locale]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{step.description[locale]}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
