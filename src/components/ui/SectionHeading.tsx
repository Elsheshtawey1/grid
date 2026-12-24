import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "light" | "dark";

export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span aria-hidden className="h-[2px] w-8 bg-gold" />
      <span className={cn("eyebrow", tone === "dark" ? "text-gold" : "text-navy/70")}>{children}</span>
    </span>
  );
}

type SectionHeadingProps = {
  label?: string;
  title: ReactNode;
  body?: string;
  tone?: Tone;
  className?: string;
  titleClassName?: string;
  action?: ReactNode;
  align?: "start" | "center";
};

export function SectionHeading({
  label,
  title,
  body,
  tone = "light",
  className,
  titleClassName,
  action,
  align = "start",
}: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-6", align === "center" && "items-center text-center", className)}>
      <div className={cn("flex w-full items-end justify-between gap-8", align === "center" && "justify-center")}>
        <div className={cn("flex flex-col gap-5", align === "center" && "items-center")}>
          {label ? <Eyebrow tone={tone}>{label}</Eyebrow> : null}
          <h2
            className={cn(
              "display text-[clamp(1.9rem,1.2rem+2.4vw,3.5rem)]",
              tone === "dark" ? "text-white" : "text-navy",
              titleClassName,
            )}
          >
            {title}
          </h2>
        </div>
        {action ? <div className="hidden shrink-0 lg:block">{action}</div> : null}
      </div>
      {body ? (
        <p className={cn("lede max-w-2xl", tone === "dark" ? "text-white/65" : "text-body")}>{body}</p>
      ) : null}
    </div>
  );
}
