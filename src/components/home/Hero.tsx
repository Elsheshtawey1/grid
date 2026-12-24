"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { ActionLink } from "@/components/ui/ActionLink";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { GridLines } from "@/components/ui/GridLines";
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
      className="relative isolate min-h-[100svh] overflow-hidden bg-navy text-white"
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
        <div className="absolute inset-0 bg-navy/45" />
        <div className="absolute inset-0 bg-linear-to-r from-navy via-navy/90 to-navy/35 rtl:bg-linear-to-l" />
        <div className="absolute inset-x-0 top-0 h-44 bg-linear-to-b from-navy/95 via-navy/50 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-72 bg-linear-to-t from-navy via-navy/60 to-transparent" />
        <div className="absolute inset-0 grain opacity-40" />
      </div>

      <GridLines className="z-10" />

      <motion.div
        style={reduceMotion ? undefined : { y: contentY, opacity: fade }}
        className="shell relative z-20 flex min-h-[100svh] flex-col justify-end pb-16 pt-32 lg:justify-center lg:pb-28"
      >
        <div className="max-w-[46rem]">
          <Eyebrow tone="dark">{dict.home.hero.eyebrow}</Eyebrow>

          <h1
            id="hero-heading"
            className="display mt-7 text-[clamp(2.75rem,1.5rem+6vw,6.25rem)] text-white text-shadow-hero"
          >
            {dict.home.hero.headline}
          </h1>

          <span aria-hidden className="mt-8 block h-[3px] w-20 bg-gold" />

          <p className="mt-7 text-[1.0625rem] font-medium text-white/90 md:text-xl">
            {dict.home.hero.subline}
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/55 md:text-[0.9375rem]">
            {dict.home.hero.body}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <ActionLink href={localePath(locale, "/services")} variant="gold">
              {dict.cta.viewServices}
            </ActionLink>
            <ActionLink href={localePath(locale, "/contact")} variant="outline">
              {dict.cta.startProject}
            </ActionLink>
          </div>
        </div>
      </motion.div>

      <div className="absolute inset-x-0 bottom-0 z-20 hidden lg:block">
        <div className="shell flex items-center justify-between border-t border-white/10 py-5">
          <span className="flex items-center gap-3 text-[0.625rem] uppercase tracking-[0.28em] text-white/45 rtl:tracking-normal">
            <ArrowDown aria-hidden className="h-3.5 w-3.5 animate-bounce text-gold" />
            {dict.home.hero.scroll}
          </span>
          <span className="text-[0.625rem] uppercase tracking-[0.28em] text-white/35 rtl:tracking-normal">
            {dict.home.hero.vertical}
          </span>
        </div>
      </div>
    </section>
  );
}
