import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ActionLink } from "@/components/ui/ActionLink";
import { localePath, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/dictionaries";

export function IntroSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const copy = dict.home.intro;

  return (
    <section aria-labelledby="intro-heading" className="relative bg-white py-20 lg:py-28">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col justify-between gap-6 lg:col-span-4">
          <div>
            <Eyebrow>{copy.label}</Eyebrow>
            <div className="mt-7">
              <ActionLink href={localePath(locale, "/about")} variant="outline-dark">
                {dict.cta.aboutGrid}
              </ActionLink>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <Reveal>
            <h2 id="intro-heading" className="display text-[clamp(1.65rem,1.1rem+1.9vw,2.9rem)] text-navy">
              {copy.statement}
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="body-copy mt-7 max-w-2xl text-[0.9375rem] md:text-base">{copy.body}</p>
          </Reveal>

          <Reveal delay={0.16}>
            <dl className="mt-12 grid gap-4 sm:grid-cols-2">
              {copy.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="relative border border-line bg-mist/60 p-6 transition-colors duration-300 hover:border-navy/25 sm:p-7"
                >
                  <span aria-hidden className="absolute inset-x-0 top-0 h-[2px] bg-gold" />
                  <dt className="eyebrow text-body">{fact.label}</dt>
                  <dd className="mt-3 text-start font-display text-2xl font-semibold text-navy sm:text-[1.75rem] rtl:text-right" dir="ltr">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
