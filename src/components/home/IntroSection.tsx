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
        <div className="lg:col-span-4">
          <Eyebrow>{copy.label}</Eyebrow>
          <div className="mt-8 hidden lg:block">
            <ActionLink href={localePath(locale, "/about")} variant="text" className="text-xs">
              {dict.cta.aboutGrid}
            </ActionLink>
          </div>
        </div>

        <div className="lg:col-span-8">
          <Reveal>
            <h2 id="intro-heading" className="display text-[clamp(1.65rem,1.1rem+1.9vw,2.9rem)] text-navy">
              {copy.statement}
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="body-copy mt-8 max-w-2xl text-[0.9375rem] md:text-base">{copy.body}</p>
          </Reveal>

          <Reveal delay={0.16}>
            <dl className="mt-12 grid gap-px border-y border-line sm:grid-cols-2">
              {copy.facts.map((fact, index) => (
                <div
                  key={fact.label}
                  className={
                    index === 0
                      ? "py-6 sm:pe-8"
                      : "py-6 sm:border-s sm:border-line sm:ps-8"
                  }
                >
                  <dt className="eyebrow text-body">{fact.label}</dt>
                  <dd className="mt-3 font-display text-2xl text-navy" dir="ltr">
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
