import { Mail, Phone } from "lucide-react";
import { GridLines } from "@/components/ui/GridLines";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ActionLink } from "@/components/ui/ActionLink";
import { site, telHref, mailHref } from "@/content/site";
import { localePath, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/dictionaries";

export function CtaBand({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const copy = dict.home.cta;

  return (
    <section aria-labelledby="cta-heading" className="relative overflow-hidden bg-navy text-white">
      <GridLines />
      <div className="shell relative py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <Eyebrow tone="dark">{copy.label}</Eyebrow>
            <h2 id="cta-heading" className="display mt-6 text-[clamp(2rem,1.3rem+2.9vw,4rem)] text-white">
              {copy.title}
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/60 md:text-base">{copy.body}</p>
          </div>

          <div className="lg:col-span-5 lg:justify-self-end">
            <ul className="space-y-3">
              {site.phones.map((phone) => (
                <li key={phone.tel}>
                  <a
                    href={telHref(phone.tel)}
                    className="inline-flex items-center gap-3 text-sm text-white/70 transition-colors duration-300 hover:text-gold"
                  >
                    <Phone aria-hidden className="h-3.5 w-3.5 text-gold" />
                    <span dir="ltr">{phone.display}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={mailHref()}
                  className="inline-flex items-center gap-3 text-sm text-white/70 transition-colors duration-300 hover:text-gold"
                >
                  <Mail aria-hidden className="h-3.5 w-3.5 text-gold" />
                  {site.email}
                </a>
              </li>
            </ul>

            <ActionLink href={localePath(locale, "/contact")} variant="gold" className="mt-8">
              {dict.cta.requestQuote}
            </ActionLink>
          </div>
        </div>
      </div>
      <div aria-hidden className="h-1 w-full bg-gold" />
    </section>
  );
}
