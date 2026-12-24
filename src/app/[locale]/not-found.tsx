"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getDictionary } from "@/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n";

export default function LocaleNotFound() {
  const pathname = usePathname() ?? "/en";
  const segment = pathname.split("/").filter(Boolean)[0] ?? "en";
  const locale: Locale = isLocale(segment) ? segment : "en";
  const dict = getDictionary(locale);

  return (
    <section className="relative flex min-h-[70svh] items-center bg-navy py-32 text-white">
      <div className="shell">
        <span className="eyebrow text-gold">{dict.notFound.label}</span>
        <h1 className="display mt-6 max-w-2xl text-[clamp(2rem,1.4rem+3vw,3.75rem)] text-white">
          {dict.notFound.title}
        </h1>
        <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/60">{dict.notFound.body}</p>
        <Link
          href={`/${locale}`}
          className="group mt-10 inline-flex h-12 items-center gap-2.5 bg-gold px-7 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-navy transition-colors duration-300 hover:bg-white rtl:tracking-normal"
        >
          <ArrowLeft aria-hidden className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1 rtl:rotate-180 rtl:group-hover:translate-x-1" />
          {dict.notFound.action}
        </Link>
      </div>
    </section>
  );
}
