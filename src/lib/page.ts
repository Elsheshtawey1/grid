import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./i18n";

/** Narrow the raw route param to a supported locale, or 404. */
export function assertLocale(value: string): Locale {
  if (!isLocale(value)) notFound();
  return value;
}
