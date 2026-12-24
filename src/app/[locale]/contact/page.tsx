import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactCards } from "@/components/contact/ContactCards";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { site, mailHref, telHref } from "@/content/site";
import { getDictionary } from "@/dictionaries";
import { assertLocale } from "@/lib/page";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbSchema, contactPageSchema } from "@/lib/schema";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = assertLocale((await params).locale);
  const dict = getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: "/contact",
    title: dict.meta.contact.title,
    description: dict.meta.contact.description,
    ogPage: "contact",
  });
}

export default async function ContactPage({ params }: PageProps) {
  const locale = assertLocale((await params).locale);
  const dict = getDictionary(locale);
  const copy = dict.contact;

  return (
    <>
      <PageHeader
        locale={locale}
        dict={dict}
        label={copy.header.label}
        title={copy.header.title}
        number={copy.header.number}
        current={dict.nav.contact}
      />

      <section aria-labelledby="contact-intro" className="bg-white py-20 lg:py-24">
        <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              label={copy.intro.label}
              title={<span id="contact-intro">{copy.intro.statement}</span>}
              titleClassName="text-[clamp(1.6rem,1.1rem+1.6vw,2.4rem)]"
            />
          </div>
          <div className="lg:col-span-5 lg:pt-14">
            <p className="body-copy max-w-xl text-[0.9375rem] md:text-base">{copy.intro.body}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="contact-cards" className="bg-white pb-20 lg:pb-24">
        <div className="shell">
          <h2 id="contact-cards" className="eyebrow mb-8 text-navy/50">
            {copy.cardsLabel}
          </h2>
          <ContactCards locale={locale} dict={dict} />
        </div>
      </section>

      <section aria-labelledby="contact-form" className="bg-mist py-20 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              label={dict.nav.contact}
              title={<span id="contact-form">{copy.formTitle}</span>}
              titleClassName="text-[clamp(1.7rem,1.2rem+1.6vw,2.6rem)]"
            />
            <p className="mt-5 text-sm leading-relaxed text-body">{copy.formBody}</p>

            <div className="mt-8 border-t border-line pt-6">
              <p className="eyebrow text-navy/50">{copy.formAside}</p>
              <ul className="mt-4 space-y-2.5">
                {site.phones.map((phone) => (
                  <li key={phone.tel}>
                    <a
                      href={telHref(phone.tel)}
                      className="text-sm font-medium text-navy transition-colors duration-300 hover:text-gold"
                      dir="ltr"
                    >
                      {phone.display}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={mailHref()}
                    className="break-all text-sm font-medium text-navy transition-colors duration-300 hover:text-gold"
                  >
                    {site.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="border border-line bg-white p-6 md:p-10">
              <InquiryForm dict={dict} />
            </div>
          </div>
        </div>
      </section>

      {site.map.embedUrl ? (
        <section aria-label={copy.locationTitle} className="bg-white">
          <div className="shell py-16">
            <div className="relative aspect-21/9 w-full overflow-hidden border border-line">
              <iframe
                src={site.map.embedUrl}
                title={copy.locationTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full"
              />
            </div>
          </div>
        </section>
      ) : null}

      <JsonLd
        data={[
          breadcrumbSchema(locale, [
            { name: dict.nav.home, path: "" },
            { name: dict.nav.contact, path: "/contact" },
          ]),
          contactPageSchema(locale, dict.meta.contact.title, dict.meta.contact.description),
        ]}
      />
    </>
  );
}
