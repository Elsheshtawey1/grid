import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { site, telHref, mailHref, waHref } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/dictionaries";

const cardClass =
  "group relative flex h-full flex-col border border-line bg-white p-7 transition-all duration-300 hover:border-navy/25 hover:shadow-[0_14px_36px_rgba(16,43,73,0.06)] lg:p-8";
const iconWrap =
  "inline-flex h-11 w-11 items-center justify-center border border-line bg-mist/70 text-navy transition-colors duration-300 group-hover:border-gold group-hover:bg-navy group-hover:text-gold";

export function ContactCards({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const copy = dict.contact;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <article className={cardClass}>
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100 rtl:origin-right"
        />
        <span className={iconWrap} aria-hidden>
          <Phone className="h-4 w-4" />
        </span>
        <h2 className="mt-6 text-lg font-semibold text-navy">{copy.phonesTitle}</h2>
        <p className="mt-2 text-sm text-body">{copy.phonesBody}</p>
        <ul className="mt-5 space-y-2.5">
          {site.phones.map((phone) => (
            <li key={phone.tel}>
              <a
                href={telHref(phone.tel)}
                className="inline-flex items-center gap-2.5 text-[0.9375rem] font-medium text-navy transition-colors duration-300 hover:text-gold"
              >
                <span dir="ltr">{phone.display}</span>
              </a>
            </li>
          ))}
        </ul>
      </article>

      <article className={cardClass}>
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100 rtl:origin-right"
        />
        <span className={iconWrap} aria-hidden>
          <Mail className="h-4 w-4" />
        </span>
        <h2 className="mt-6 text-lg font-semibold text-navy">{copy.emailTitle}</h2>
        <p className="mt-2 text-sm text-body">{copy.emailBody}</p>
        <a
          href={mailHref()}
          className="mt-5 inline-flex items-center gap-2.5 break-all text-[0.9375rem] font-medium text-navy transition-colors duration-300 hover:text-gold"
        >
          {site.email}
        </a>
      </article>

      <article className={cardClass}>
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100 rtl:origin-right"
        />
        <span className={iconWrap} aria-hidden>
          <MessageCircle className="h-4 w-4" />
        </span>
        <h2 className="mt-6 text-lg font-semibold text-navy">{copy.whatsappTitle}</h2>
        <p className="mt-2 text-sm text-body">{copy.whatsappBody}</p>
        <ul className="mt-5 space-y-2.5">
          {site.phones.map((phone) => (
            <li key={phone.wa}>
              <a
                href={waHref(phone.wa)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-[0.9375rem] font-medium text-navy transition-colors duration-300 hover:text-gold"
              >
                <span dir="ltr">{phone.display}</span>
                <span className="border border-line bg-mist/60 px-2 py-0.5 text-[0.625rem] uppercase tracking-[0.14em] text-body rtl:tracking-normal">
                  {dict.cta.whatsapp}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-xs leading-relaxed text-body/80">{dict.common.whatsappNote}</p>
      </article>

      <article className={cardClass}>
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100 rtl:origin-right"
        />
        <span className={iconWrap} aria-hidden>
          <MapPin className="h-4 w-4" />
        </span>
        <h2 className="mt-6 text-lg font-semibold text-navy">{copy.locationTitle}</h2>
        <p className="mt-2 text-sm text-body">{copy.locationBody}</p>
        <p className="mt-5 text-[0.9375rem] font-medium text-navy">{site.location[locale]}</p>

        {site.map.url ? (
          <a
            href={site.map.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex w-fit items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-navy transition-colors duration-300 hover:text-gold rtl:tracking-normal"
          >
            {dict.cta.getDirections}
          </a>
        ) : (
          <p className="mt-5 text-xs leading-relaxed text-body/80">{copy.mapPendingBody}</p>
        )}
      </article>
    </div>
  );
}
