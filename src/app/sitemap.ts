import type { MetadataRoute } from "next";
import { locales, routes } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/seo";

const priorities: Record<string, number> = {
  "": 1,
  "/about": 0.8,
  "/services": 0.9,
  "/projects": 0.8,
  "/brands": 0.7,
  "/how-we-work": 0.6,
  "/contact": 0.9,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return locales.flatMap((locale) =>
    routes.map((path) => ({
      url: absoluteUrl(`/${locale}${path}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: priorities[path] ?? 0.5,
      alternates: {
        languages: Object.fromEntries(
          locales.map((alternate) => [alternate, absoluteUrl(`/${alternate}${path}`)]),
        ),
      },
    })),
  );
}
