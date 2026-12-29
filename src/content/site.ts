import type { Locale } from "@/lib/i18n";

export type Localized = Record<Locale, string>;

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const site = {
  /** Absolute site origin, used for canonical URLs, hreflang, sitemap and JSON-LD. */
  url: (rawUrl && rawUrl.length > 0 ? rawUrl : "https://grid-website-seven.vercel.app").replace(/\/+$/, ""),

  name: {
    en: "GRID for Contracting and General Supplies",
    ar: "GRID للمقاولات والتوريدات العامة",
  } satisfies Localized,

  legalName: {
    en: "GRID for Contracting and General Supplies",
    ar: "GRID للمقاولات والتوريدات العامة",
  } satisfies Localized,

  /** Brand mark text, kept in Latin in both languages, exactly as in the company profile. */
  brand: "GRID",
  brandDescriptor: {
    en: "For Contracting and General Supplies",
    ar: "للمقاولات والتوريدات العامة",
  } satisfies Localized,

  tagline: {
    en: "General supplies. Accurate pricing. Reliable delivery.",
    ar: "توريدات عامة. تسعير دقيق. تسليم موثوق.",
  } satisfies Localized,

  /** Primary contact numbers, in the order printed in the company profile. */
  phones: [
    { display: "+20 122 873 4043", tel: "+201228734043", wa: "201228734043" },
    { display: "+20 111 164 5202", tel: "+201111645202", wa: "201111645202" },
    { display: "+20 127 235 8152", tel: "+201272358152", wa: "201272358152" },
  ],

  email: "info@grid-company.com",

  location: {
    en: "Cairo, Egypt",
    ar: "القاهرة، مصر",
  } satisfies Localized,

  commercialRegister: "229952",
  taxCard: "697-267-733",

  /**
   * Map is only rendered when a verified location is configured.
   * TODO: add the office street address and a Google Maps link here once the
   * client confirms them. The company profile only states "Cairo, Egypt".
   */
  map: {
    /** e.g. "https://maps.google.com/?q=..." — leave empty until verified. */
    url: "",
    /** Optional embeddable map URL (Google Maps embed src). Leave empty until verified. */
    embedUrl: "",
    address: {
      en: "",
      ar: "",
    } as Localized,
  },

  /** Optional form endpoint; empty means the mailto fallback is used. */
  inquiryEndpoint: (process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT ?? "").trim(),

  analytics: {
    gaMeasurementId: (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "").trim(),
  },
} as const;

export const telHref = (tel: string) => `tel:${tel}`;
export const waHref = (number: string, text?: string) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const mailHref = (subject?: string) =>
  `mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
