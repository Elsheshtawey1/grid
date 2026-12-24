import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "../globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/ui/WhatsAppFab";
import { JsonLd } from "@/components/ui/JsonLd";
import { getDictionary } from "@/dictionaries";
import { site } from "@/content/site";
import { direction, isLocale, locales } from "@/lib/i18n";
import { organizationSchema, websiteSchema } from "@/lib/schema";

const archivo = localFont({
  src: [{ path: "../../fonts/archivo-latin-var.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-archivo",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

const inter = localFont({
  src: [{ path: "../../fonts/inter-latin-var.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-inter",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});

const plexArabic = localFont({
  src: [
    { path: "../../fonts/plex-arabic-400.woff2", weight: "400", style: "normal" },
    { path: "../../fonts/plex-arabic-500.woff2", weight: "500", style: "normal" },
    { path: "../../fonts/plex-arabic-600.woff2", weight: "600", style: "normal" },
    { path: "../../fonts/plex-arabic-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-plex-arabic",
  display: "swap",
  preload: false,
  fallback: ["Segoe UI", "Tahoma", "sans-serif"],
});

export const viewport: Viewport = {
  themeColor: "#102B49",
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  const verification = (process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "").trim();

  return {
    metadataBase: new URL(site.url),
    title: { default: dict.meta.home.title, template: "%s" },
    description: dict.meta.home.description,
    applicationName: site.name[locale],
    authors: [{ name: site.name[locale], url: site.url }],
    creator: site.name[locale],
    publisher: site.name[locale],
    formatDetection: { telephone: true, address: true, email: true },
    icons: {
      icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
      shortcut: ["/icon.svg"],
      apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    },
    ...(verification ? { verification: { google: verification } } : {}),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return null;
  }

  const dict = getDictionary(locale);
  const gaId = site.analytics.gaMeasurementId;

  return (
    <html
      lang={locale}
      dir={direction(locale)}
      className={`${archivo.variable} ${inter.variable} ${plexArabic.variable}`}
    >
      <body className="min-h-svh bg-white font-sans text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:bg-gold focus:px-5 focus:py-3 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.14em] focus:text-navy"
        >
          {dict.common.skipToContent}
        </a>

        <Header locale={locale} dict={dict} />
        <main id="main-content">{children}</main>
        <Footer locale={locale} dict={dict} />
        <WhatsAppFab dict={dict} />

        <JsonLd data={[organizationSchema(locale), websiteSchema(locale)]} />

        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>

        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}', { anonymize_ip: true });`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
