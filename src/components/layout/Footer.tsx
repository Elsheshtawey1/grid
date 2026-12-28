import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { navItems } from "@/content/navigation";
import { supplyLines } from "@/content/services";
import { site, telHref, mailHref } from "@/content/site";
import { localePath, otherLocale, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/dictionaries";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-navy-deep text-white/65">
      <div aria-hidden className="arch-grid-dark pointer-events-none absolute inset-0 opacity-40" />
      <div className="shell relative pb-24 pt-16 lg:pb-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo locale={locale} className="text-white" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/60">{dict.footer.tagline}</p>
            <div className="mt-6 inline-flex items-center gap-2.5 border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs text-white/70">
              <MapPin aria-hidden className="h-3.5 w-3.5 shrink-0 text-gold" />
              <span>{site.location[locale]}</span>
            </div>
          </div>

          <nav aria-label={dict.footer.navTitle} className="lg:col-span-2">
            <h2 className="eyebrow text-white/45">{dict.footer.navTitle}</h2>
            <ul className="mt-5 space-y-3">
              {navItems.map((item) => (
                <li key={item.key}>
                  <Link
                    href={localePath(locale, item.path)}
                    className="inline-flex items-center text-sm text-white/65 transition-colors duration-300 hover:text-gold"
                  >
                    {dict.nav[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={dict.footer.servicesTitle} className="lg:col-span-3">
            <h2 className="eyebrow text-white/45">{dict.footer.servicesTitle}</h2>
            <ul className="mt-5 space-y-3">
              {supplyLines.map((line) => (
                <li key={line.id}>
                  <Link
                    href={`${localePath(locale, "/services")}#${line.id}`}
                    className="inline-flex items-center text-sm text-white/65 transition-colors duration-300 hover:text-gold"
                  >
                    {line.title[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="eyebrow text-white/45">{dict.footer.contactTitle}</h2>
            <ul className="mt-5 space-y-3">
              {site.phones.map((phone) => (
                <li key={phone.tel}>
                  <a
                    href={telHref(phone.tel)}
                    className="inline-flex items-center gap-2.5 text-sm text-white/70 transition-colors duration-300 hover:text-gold"
                  >
                    <Phone aria-hidden className="h-3.5 w-3.5 shrink-0 text-gold/80" />
                    <span dir="ltr">{phone.display}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={mailHref()}
                  className="inline-flex items-center gap-2.5 text-sm text-white/70 transition-colors duration-300 hover:text-gold"
                >
                  <Mail aria-hidden className="h-3.5 w-3.5 shrink-0 text-gold/80" />
                  <span className="break-all">{site.email}</span>
                </a>
              </li>
            </ul>
            <Link
              href={`/${otherLocale(locale)}`}
              hrefLang={otherLocale(locale)}
              lang={otherLocale(locale)}
              className="mt-7 inline-flex items-center gap-2 border border-white/15 bg-white/[0.03] px-3.5 py-2 text-[0.6875rem] font-medium tracking-wide text-white/70 transition-colors duration-300 hover:border-gold hover:text-white"
            >
              {dict.common.switchLanguage}
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name[locale]}. {dict.footer.rights}
          </p>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>
              {dict.home.intro.facts[0].label}: <span dir="ltr" className="text-white/65">{site.commercialRegister}</span>
            </span>
            <span className="hidden h-3 w-px bg-white/20 md:block" />
            <span>
              {dict.home.intro.facts[1].label}: <span dir="ltr" className="text-white/65">{site.taxCard}</span>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
