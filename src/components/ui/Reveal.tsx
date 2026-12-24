"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Scroll reveal with a shared observer plus a scroll fallback.
 * The fallback matters: a fast scroll or an anchor jump can move an element past
 * the viewport between observer frames, and the content must never stay hidden.
 */
type RegistryEntry = { el: Element; show: () => void };

const registry = new Set<RegistryEntry>();
let observer: IntersectionObserver | null = null;
let ticking = false;

function showEntry(target: Element) {
  registry.forEach((entry) => {
    if (entry.el === target) entry.show();
  });
}

function flush() {
  ticking = false;
  const limit = window.innerHeight * 0.92;
  registry.forEach((entry) => {
    if (entry.el.getBoundingClientRect().top < limit) entry.show();
  });
}

function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(flush);
}

function register(el: Element, show: () => void) {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) showEntry(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
  }

  const entry: RegistryEntry = { el, show };
  registry.add(entry);
  observer.observe(el);

  return () => {
    registry.delete(entry);
    observer?.unobserve(el);
  };
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
};

export function Reveal({ children, className, delay = 0, y = 26, duration = 0.75 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      setShown(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    let revealed = false;
    const show = () => {
      if (revealed) return;
      revealed = true;
      setShown(true);
    };

    const unregister = register(el, show);
    // Elements already on screen (or already scrolled past) at mount.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) show();

    return unregister;
  }, [reduceMotion]);

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y }}
      animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
