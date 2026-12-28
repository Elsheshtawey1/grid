"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ActionLink } from "@/components/ui/ActionLink";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { GridLines } from "@/components/ui/GridLines";
import { pillars } from "@/content/services";
import { localePath, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/dictionaries";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  return (
    <section
      ref={ref}
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-navy text-white"
    >
      <div className="absolute inset-0">
        <motion.div style={reduceMotion ? undefined : { y: imageY }} className="absolute inset-[-6%]">
          <Image
            src="/images/projects/hero-1800.webp"
            alt={
              locale === "ar"
                ? "فيلات مشروع Belle Vie بمدينة زايد الجديدة بين المساحات الخضراء"
                : "Villas at the Belle Vie development in New Zayed City, seen across landscaped gardens"
            }
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
        <div className="absolute inset-0 bg-navy/50" />
        <div className="absolute inset-0 bg-linear-to-r from-navy via-navy/92 to-navy/45 rtl:bg-linear-to-l" />
        <div className="absolute inset-x-0 top-0 h-44 bg-linear-to-b from-navy/95 via-navy/55 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-linear-to-t from-navy via-navy/65 to-transparent" />
        <div className="absolute inset-0 grain opacity-35" />
      </div>

      <GridLines className="z-10" />

      <motion.div
        style={reduceMotion ? undefined : { y: contentY, opacity: fade }}
        className="shell relative z-20 my-auto pb-12 pt-32 lg:pb-16 lg:pt-36"
      >
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <Eyebrow tone="dark">{dict.home.hero.eyebrow}</Eyebrow>

            <h1
              id="hero-heading"
              className="display mt-7 max-w-[14ch] text-[clamp(2.75rem,1.5rem+5.8vw,6rem)] text-white text-shadow-hero"
            >
              {dict.home.hero.headline}
            </h1>

            <span aria-hidden className="mt-8 block h-[3px] w-20 bg-gold" />

            <p className="mt-7 text-[1.0625rem] font-medium text-white/95 md:text-xl">
              {dict.home.hero.subline}
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/65 md:text-[0.9375rem]">
              {dict.home.hero.body}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3.5">
              <ActionLink href={localePath(locale, "/services")} variant="gold">
                {dict.cta.viewServices}
              </ActionLink>
              <ActionLink href={localePath(locale, "/contact")} variant="outline">
                {dict.cta.startProject}
              </ActionLink>
            </div>
          </motion.div>

          <motion.aside
            initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            aria-label={dict.home.services.label}
            className="hidden border border-white/15 bg-navy-deep/75 p-6 backdrop-blur-md lg:col-span-4 lg:block xl:p-7"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="eyebrow text-gold">{dict.home.services.label}</span>
              <span className="h-2 w-2 bg-gold" aria-hidden />
            </div>

            <ul className="divide-y divide-white/10">
              {pillars.map((pillar) => (
                <li key={pillar.id}>
                  <Link
                    href={`${localePath(locale, "/services")}#${pillar.id}`}
                    className="group flex items-start justify-between gap-4 py-4 transition-colors hover:text-gold"
                  >
                    <div>
                      <span className="font-display text-xs font-semibold text-gold" dir="ltr">
                        {pillar.index}
                      </span>
                      <span className="mt-1 block text-sm font-semibold text-white transition-colors group-hover:text-gold">
                        {pillar.title[locale]}
                      </span>
                    </div>
                    <ArrowUpRight
                      aria-hidden
                      className="mt-1 h-4 w-4 shrink-0 text-white/40 transition-all duration-300 group-hover:text-gold rtl:-scale-x-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <dl className="mt-2 grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
              {dict.home.intro.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-[0.625rem] uppercase tracking-[0.14em] text-white/50 rtl:tracking-normal">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-start font-display text-base font-semibold text-white rtl:text-right" dir="ltr">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.aside>
        </div>
      </motion.div>

      <div className="relative z-20 hidden lg:block">
        <div className="shell flex items-center justify-between border-t border-white/10 py-5">
          <span className="flex items-center gap-3 text-[0.625rem] uppercase tracking-[0.28em] text-white/55 rtl:tracking-normal">
            <ArrowDown aria-hidden className="h-3.5 w-3.5 animate-bounce text-gold" />
            {dict.home.hero.scroll}
          </span>
          <span className="text-[0.625rem] uppercase tracking-[0.28em] text-white/40 rtl:tracking-normal">
            {dict.home.hero.vertical}
          </span>
        </div>
      </div>
    </section>
  );
}
