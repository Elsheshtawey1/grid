"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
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
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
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
    if (open) {
      wasOpenRef.current = true;
      closeButtonRef.current?.focus();
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuButtonRef.current?.focus();
    }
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
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter,box-shadow] duration-500",
          solid
            ? "border-b border-white/10 bg-navy/95 shadow-[0_8px_30px_rgba(10,29,49,0.22)] backdrop-blur-md supports-[backdrop-filter]:bg-navy/88"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="shell flex h-[4.5rem] items-center justify-between gap-6 lg:h-[5.25rem]">
          <Link
            href={localePath(locale, "")}
            aria-label={dict.a11y.homeLink}
            className="shrink-0 text-white transition-opacity duration-300 hover:opacity-90"
          >
            <Logo locale={locale} />
          </Link>

          <nav aria-label={dict.nav.home} className="hidden shrink-0 items-center gap-1 lg:flex">
            {navItems
              .filter((item) => item.key !== "home")
              .map((item) => (
                <Link
                  key={item.key}
                  href={localePath(locale, item.path)}
                  aria-current={isActive(item.path) ? "page" : undefined}
                  className={cn(
                    "group relative whitespace-nowrap px-3 py-2 text-[0.6875rem] font-medium uppercase tracking-[0.12em] transition-colors duration-300 rtl:tracking-normal xl:px-3.5",
                    isActive(item.path) ? "text-white" : "text-white/70 hover:text-white",
                  )}
                >
                  {dict.nav[item.key]}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-3 -bottom-0.5 h-[2px] origin-center bg-gold transition-transform duration-300",
                      isActive(item.path) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </Link>
              ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              href={switchLocalePath(pathname, otherLocale(locale))}
              hrefLang={otherLocale(locale)}
              lang={otherLocale(locale)}
              aria-label={dict.common.switchLanguageLabel}
              className="hidden h-9 items-center border border-white/20 bg-white/[0.03] px-3.5 text-[0.6875rem] font-medium tracking-wide text-white/80 transition-all duration-300 hover:border-gold hover:bg-white/[0.08] hover:text-white sm:inline-flex"
            >
              {dict.common.switchLanguage}
            </Link>

            <Link
              href={localePath(locale, "/contact")}
              className="hidden h-9 items-center bg-gold px-5 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-navy shadow-[0_2px_10px_rgba(245,180,0,0.2)] transition-all duration-300 hover:bg-white active:scale-[0.98] lg:inline-flex rtl:tracking-normal"
            >
              {dict.cta.requestQuote}
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label={dict.a11y.openMenu}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              className="-me-2 inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-gold/60 lg:hidden"
            >
              <Menu aria-hidden className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-navigation"
            key="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label={dict.a11y.openMenu}
            initial={reduceMotion ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="fixed inset-0 z-[60] flex flex-col bg-navy text-white lg:hidden"
          >
            <div className="shell flex h-[4.5rem] shrink-0 items-center justify-between border-b border-white/10">
              <Logo locale={locale} />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label={dict.a11y.closeMenu}
                className="-me-2 inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-gold"
              >
                <X aria-hidden className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label={dict.a11y.openMenu} className="shell flex flex-1 flex-col justify-between overflow-y-auto py-6">
              <ul className="border-t border-white/10">
                {navItems.map((item, index) => (
                  <li key={item.key} className="border-b border-white/10">
                    <Link
                      href={localePath(locale, item.path)}
                      aria-current={isActive(item.path) ? "page" : undefined}
                      className="flex items-center justify-between gap-4 py-4 transition-colors hover:text-gold"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="w-6 shrink-0 text-[0.625rem] font-semibold tracking-widest text-gold" dir="ltr">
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
                      </span>
                      <ArrowUpRight aria-hidden className="h-4 w-4 text-white/30 rtl:-scale-x-100" />
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-8 space-y-5 border-t border-white/10 pt-6">
                <Link
                  href={localePath(locale, "/contact")}
                  className="flex h-12 w-full items-center justify-center bg-gold px-6 text-xs font-semibold uppercase tracking-[0.14em] text-navy transition-colors hover:bg-white rtl:tracking-normal"
                >
                  {dict.cta.requestQuote}
                </Link>

                <div className="flex flex-col gap-3">
                  <a
                    href={telHref(site.phones[0].tel)}
                    className="flex items-center gap-3 text-sm text-white/75 transition-colors hover:text-gold"
                  >
                    <Phone aria-hidden className="h-4 w-4 text-gold" />
                    <span dir="ltr">{site.phones[0].display}</span>
                  </a>
                  <a href={mailHref()} className="flex items-center gap-3 text-sm text-white/75 transition-colors hover:text-gold">
                    <Mail aria-hidden className="h-4 w-4 text-gold" />
                    <span>{site.email}</span>
                  </a>
                </div>

                <Link
                  href={switchLocalePath(pathname, otherLocale(locale))}
                  hrefLang={otherLocale(locale)}
                  lang={otherLocale(locale)}
                  className="inline-flex w-fit items-center gap-2 border border-white/20 px-4 py-2 text-xs font-medium tracking-wide text-white/80 transition-colors hover:border-gold hover:text-white"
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
