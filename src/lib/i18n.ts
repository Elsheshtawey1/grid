export const locales = ["en", "ar"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "ar" : "en";
}

export function direction(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

/** Path of a route inside a locale, always starting with a slash. "" for home. */
export type RoutePath = "" | "/about" | "/services" | "/projects" | "/brands" | "/how-we-work" | "/contact";

export const routes: RoutePath[] = [
  "",
  "/about",
  "/services",
  "/projects",
  "/brands",
  "/how-we-work",
  "/contact",
];

export function localePath(locale: Locale, path: RoutePath): string {
  return `/${locale}${path}`;
}

export function switchLocalePath(pathname: string, locale: Locale): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return `/${locale}`;
  if (isLocale(segments[0])) {
    segments[0] = locale;
  } else {
    segments.unshift(locale);
  }
  return `/${segments.join("/")}`;
}
