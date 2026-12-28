import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { GridLines } from "@/components/ui/GridLines";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { localePath, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/dictionaries";

type PageHeaderProps = {
  locale: Locale;
  dict: Dictionary;
  label: string;
  title: string;
  number: string;
  /** Current page label for the breadcrumb. */
  current: string;
};

export function PageHeader({ locale, dict, label, title, number, current }: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden bg-navy pb-14 pt-32 text-white md:pb-20 md:pt-40 lg:pb-24">
      <div aria-hidden className="arch-grid-dark pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-navy-deep/40 via-transparent to-navy-deep/30"
      />
      <GridLines />

      <div className="shell relative">
        <nav aria-label={dict.common.breadcrumb}>
          <ol className="inline-flex items-center gap-2 border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[0.6875rem] tracking-wide text-white/55">
            <li>
              <Link
                href={localePath(locale, "")}
                className="transition-colors duration-300 hover:text-gold"
              >
                {dict.nav.home}
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="h-3 w-3 text-white/35 rtl:-scale-x-100" />
            </li>
            <li aria-current="page" className="font-medium text-white/90">
              {current}
            </li>
          </ol>
        </nav>

        <div className="mt-10 flex items-end justify-between gap-8">
          <div className="max-w-3xl">
            <Eyebrow tone="dark">{label}</Eyebrow>
            <h1 className="display mt-6 text-[clamp(2.4rem,1.6rem+4vw,4.75rem)] text-white">{title}</h1>
            <span aria-hidden className="mt-7 block h-[3px] w-16 bg-gold" />
          </div>
          <span
            aria-hidden
            dir="ltr"
            className="display hidden select-none text-[8.5rem] leading-none text-white/[0.05] lg:block xl:text-[11.5rem]"
          >
            {number}
          </span>
        </div>
      </div>

      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-gold/70 via-white/15 to-transparent rtl:bg-linear-to-l"
      />
    </header>
  );
}
