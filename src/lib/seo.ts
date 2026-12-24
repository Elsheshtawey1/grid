import type { Metadata } from "next";
import { site } from "@/content/site";
import { locales, type Locale } from "./i18n";

export function absoluteUrl(path: string): string {
  if (path === "/" || path === "") return site.url;
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export function ogImagePath(page: string, locale: Locale): string {
  return `/images/og/${page}-${locale}.jpg`;
}

type PageMetaInput = {
  locale: Locale;
  /** Route inside the locale, "" for home. */
  path: string;
  title: string;
  description: string;
  /** Used to pick the Open Graph card, e.g. "home" | "about". */
  ogPage: string;
  keywords?: string[];
};

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  ogPage,
  keywords,
}: PageMetaInput): Metadata {
  const canonical = absoluteUrl(`/${locale}${path}`);
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = absoluteUrl(`/${l}${path}`);
  languages["x-default"] = absoluteUrl(`/en${path}`);

  const ogImage = absoluteUrl(ogImagePath(ogPage, locale));

  return {
    metadataBase: new URL(site.url),
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      siteName: site.name[locale],
      locale: locale === "ar" ? "ar_EG" : "en_EG",
      alternateLocale: locale === "ar" ? "en_EG" : "ar_EG",
      url: canonical,
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}
