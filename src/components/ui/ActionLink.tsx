import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "gold" | "navy" | "outline" | "outline-dark" | "text";

const base =
  "group inline-flex items-center justify-center gap-2.5 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] transition-all duration-300 active:scale-[0.985] rtl:tracking-normal";

const variants: Record<Variant, string> = {
  gold: "h-12 bg-gold px-7 text-navy shadow-[0_4px_14px_rgba(245,180,0,0.22)] hover:bg-white hover:shadow-[0_6px_20px_rgba(255,255,255,0.2)]",
  navy: "h-12 bg-navy px-7 text-white shadow-[0_4px_14px_rgba(16,43,73,0.16)] hover:bg-gold hover:text-navy hover:shadow-[0_6px_20px_rgba(245,180,0,0.25)]",
  outline:
    "h-12 border border-white/30 bg-white/[0.03] px-7 text-white hover:border-gold hover:bg-gold hover:text-navy",
  "outline-dark":
    "h-12 border border-navy/20 bg-white px-7 text-navy hover:border-navy hover:bg-navy hover:text-white",
  text: "py-1 text-navy hover:text-gold",
};

type ActionLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  showArrow?: boolean;
  ariaLabel?: string;
};

function isExternal(href: string) {
  return href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
}

export function ActionLink({
  href,
  children,
  variant = "gold",
  className,
  showArrow = true,
  ariaLabel,
}: ActionLinkProps) {
  const content = (
    <>
      <span>{children}</span>
      {showArrow ? (
        <ArrowRight
          aria-hidden
          className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
        />
      ) : null}
    </>
  );

  if (isExternal(href)) {
    return (
      <a
        href={href}
        className={cn(base, variants[variant], className)}
        aria-label={ariaLabel}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={cn(base, variants[variant], className)} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}
