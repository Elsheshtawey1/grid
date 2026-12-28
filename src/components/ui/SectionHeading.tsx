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
      <span aria-hidden className="h-[2px] w-7 bg-gold transition-all duration-300" />
      <span className={cn("eyebrow", tone === "dark" ? "text-gold" : "text-navy/75")}>{children}</span>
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
    <div className={cn("flex flex-col gap-5", align === "center" && "items-center text-center", className)}>
      <div
        className={cn(
          "flex w-full flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8",
          align === "center" && "lg:justify-center",
        )}
      >
        <div className={cn("flex flex-col gap-4", align === "center" && "items-center")}>
          {label ? <Eyebrow tone={tone}>{label}</Eyebrow> : null}
          <h2
            className={cn(
              "display text-[clamp(1.9rem,1.2rem+2.4vw,3.35rem)]",
              tone === "dark" ? "text-white" : "text-navy",
              titleClassName,
            )}
          >
            {title}
          </h2>
        </div>
        {action ? <div className="shrink-0 self-start lg:self-end">{action}</div> : null}
      </div>
      {body ? (
        <p className={cn("lede max-w-2xl", tone === "dark" ? "text-white/70" : "text-body")}>{body}</p>
      ) : null}
    </div>
  );
}
