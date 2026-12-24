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
      <GridLines />
      <div className="shell relative">
        <nav aria-label={dict.common.breadcrumb}>
          <ol className="flex items-center gap-2 text-[0.6875rem] tracking-wide text-white/45">
            <li>
              <Link
                href={localePath(locale, "")}
                className="transition-colors duration-300 hover:text-gold"
              >
                {dict.nav.home}
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="h-3 w-3 rtl:-scale-x-100" />
            </li>
            <li aria-current="page" className="text-white/80">
              {current}
            </li>
          </ol>
        </nav>

        <div className="mt-10 flex items-end justify-between gap-8">
          <div className="max-w-3xl">
            <Eyebrow tone="dark">{label}</Eyebrow>
            <h1 className="display mt-6 text-[clamp(2.4rem,1.6rem+4vw,4.75rem)] text-white">{title}</h1>
          </div>
          <span
            aria-hidden
            className="display hidden select-none text-[9rem] leading-none text-white/[0.06] lg:block xl:text-[12rem]"
          >
            {number}
          </span>
        </div>
      </div>
    </header>
  );
}
