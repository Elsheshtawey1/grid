import { site } from "@/content/site";
import { absoluteUrl } from "./seo";
import type { Locale } from "./i18n";

const description: Record<Locale, string> = {
  en: "GRID for Contracting and General Supplies is an Egyptian company providing general supplies, including electrical materials, and carrying out contracting works.",
  ar: "GRID للمقاولات والتوريدات العامة شركة مصرية تعمل في التوريدات العامة، ومنها المواد الكهربائية، وتنفّذ أعمال المقاولات.",
};

export function organizationSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name[locale],
    legalName: site.legalName[locale],
    alternateName: "GRID",
    url: absoluteUrl(`/${locale}`),
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/brand/grid-logo.png"),
      width: 512,
      height: 512,
    },
    description: description[locale],
    email: site.email,
    telephone: site.phones.map((phone) => phone.tel),
    address: {
      "@type": "PostalAddress",
      addressLocality: locale === "ar" ? "القاهرة" : "Cairo",
      addressCountry: "EG",
    },
    areaServed: {
      "@type": "Country",
      name: locale === "ar" ? "مصر" : "Egypt",
    },
    contactPoint: site.phones.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone.tel,
      contactType: "sales",
      areaServed: "EG",
      availableLanguage: ["en", "ar"],
    })),
    knowsAbout:
      locale === "ar"
        ? ["توريدات عامة", "مواد كهربائية", "كابلات وأسلاك", "حصر كميات", "مقاولات كهربائية"]
        : [
            "General supplies",
            "Electrical materials",
            "Cables and wires",
            "Electrical quantity takeoff",
            "Electrical contracting",
          ],
  };
}

export function websiteSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: absoluteUrl(`/${locale}`),
    name: site.name[locale],
    inLanguage: locale === "ar" ? "ar" : "en",
    publisher: { "@id": `${site.url}/#organization` },
  };
}

export type BreadcrumbItem = { name: string; path: string };

export function breadcrumbSchema(locale: Locale, items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(`/${locale}${item.path}`),
    })),
  };
}

export function contactPageSchema(locale: Locale, name: string, descriptionText: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name,
    description: descriptionText,
    url: absoluteUrl(`/${locale}/contact`),
    about: { "@id": `${site.url}/#organization` },
    inLanguage: locale === "ar" ? "ar" : "en",
  };
}
