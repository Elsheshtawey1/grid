import { notFound } from "next/navigation";

/**
 * Catches any unknown path inside a locale so the styled not-found page
 * (with header, footer and language context) is used instead of the default.
 */
export default function CatchAllPage() {
  notFound();
}
