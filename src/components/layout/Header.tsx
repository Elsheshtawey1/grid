"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail, Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { navItems } from "@/content/navigation";
import { site, telHref, mailHref } from "@/content/site";
import { localePath, otherLocale, switchLocalePath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import type { Dictionary } from "@/dictionaries";

type HeaderProps = {
  locale: Locale;
  dict: Dictionary;
};

export function Header({ locale, dict }: HeaderProps) {
  const pathname = usePathname() ?? `/${locale}`;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;
  const solid = !isHome || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (path: string) => {
    if (path === "") return isHome;
    return pathname === `/${locale}${path}` || pathname.startsWith(`/${locale}${path}/`);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
          solid
            ? "border-b border-white/10 bg-navy/95 backdrop-blur-md supports-[backdrop-filter]:bg-navy/85"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="shell flex h-[4.5rem] items-center justify-between gap-6 lg:h-[5.25rem]">
          <Link
            href={localePath(locale, "")}
            aria-label={dict.a11y.homeLink}
            className="shrink-0 text-white transition-opacity duration-300 hover:opacity-85"
          >
            <Logo locale={locale} />
          </Link>

          <nav aria-label={dict.nav.home} className="hidden shrink-0 items-center gap-0.5 lg:flex">
            {navItems
              .filter((item) => item.key !== "home")
              .map((item) => (
                <Link
                  key={item.key}
                  href={localePath(locale, item.path)}
                  aria-current={isActive(item.path) ? "page" : undefined}
                  className={cn(
                    "group relative whitespace-nowrap px-2.5 py-2 text-[0.6563rem] font-medium uppercase tracking-[0.1em] transition-colors duration-300 rtl:tracking-normal xl:px-3 xl:text-[0.6875rem] xl:tracking-[0.12em]",
                    isActive(item.path) ? "text-white" : "text-white/60 hover:text-white",
                  )}
                >
                  {dict.nav[item.key]}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-3 -bottom-0.5 h-px origin-center bg-gold transition-transform duration-300",
                      isActive(item.path) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </Link>
              ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href={switchLocalePath(pathname, otherLocale(locale))}
              hrefLang={otherLocale(locale)}
              lang={otherLocale(locale)}
              aria-label={dict.common.switchLanguageLabel}
              className="hidden h-9 items-center border border-white/20 px-3 text-[0.6875rem] font-medium tracking-wide text-white/75 transition-colors duration-300 hover:border-gold hover:text-white sm:inline-flex"
            >
              {dict.common.switchLanguage}
            </Link>

            <Link
              href={localePath(locale, "/contact")}
              className="hidden h-9 items-center bg-gold px-5 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-navy transition-colors duration-300 hover:bg-white lg:inline-flex rtl:tracking-normal"
            >
              {dict.cta.requestQuote}
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={dict.a11y.openMenu}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              className="-me-2 inline-flex h-10 w-10 items-center justify-center text-white lg:hidden"
            >
              <Menu aria-hidden className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-navigation"
            key="mobile-nav"
            initial={reduceMotion ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-[60] flex flex-col bg-navy text-white lg:hidden"
          >
            <div className="shell flex h-[4.5rem] shrink-0 items-center justify-between">
              <Logo locale={locale} />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={dict.a11y.closeMenu}
                className="-me-2 inline-flex h-10 w-10 items-center justify-center"
              >
                <X aria-hidden className="h-6 w-6" />
              </button>
            </div>

            <nav aria-label={dict.a11y.openMenu} className="shell flex-1 overflow-y-auto pb-6">
              <ul className="mt-4 border-t border-white/10">
                {navItems.map((item, index) => (
                  <li key={item.key} className="border-b border-white/10">
                    <Link
                      href={localePath(locale, item.path)}
                      aria-current={isActive(item.path) ? "page" : undefined}
                      className="flex items-baseline gap-4 py-4"
                    >
                      <span className="w-6 shrink-0 text-[0.625rem] font-medium tracking-widest text-gold">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "display text-2xl",
                          isActive(item.path) ? "text-gold" : "text-white",
                        )}
                      >
                        {dict.nav[item.key]}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-4">
                <a
                  href={telHref(site.phones[0].tel)}
                  className="flex items-center gap-3 text-sm text-white/75"
                >
                  <Phone aria-hidden className="h-4 w-4 text-gold" />
                  <span dir="ltr">{site.phones[0].display}</span>
                </a>
                <a href={mailHref()} className="flex items-center gap-3 text-sm text-white/75">
                  <Mail aria-hidden className="h-4 w-4 text-gold" />
                  <span>{site.email}</span>
                </a>
                <Link
                  href={switchLocalePath(pathname, otherLocale(locale))}
                  hrefLang={otherLocale(locale)}
                  lang={otherLocale(locale)}
                  className="inline-flex w-fit items-center gap-2 border border-white/20 px-4 py-2 text-xs font-medium tracking-wide text-white/80"
                >
                  {dict.common.switchLanguage}
                  <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                </Link>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
