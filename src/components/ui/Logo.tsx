import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type Tone = "light" | "dark";

/**
 * The GRID mark: a 3 x 3 grid of squares, two of them gold.
 * Geometry taken from the company profile logo (square 250, gap 27.5 in an 805 box).
 */
export function GridMark({ className, tone = "light" }: { className?: string; tone?: Tone }) {
  const cell = tone === "light" ? "#FFFFFF" : "#102B49";
  const gold = "#F5B400";
  const positions = [0, 277.5, 555];
  return (
    <svg
      viewBox="0 0 805 805"
      className={className}
      focusable="false"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      {positions.map((y) =>
        positions.map((x) => {
          const isGold = y === 277.5 && (x === 277.5 || x === 555);
          return <rect key={`${x}-${y}`} x={x} y={y} width="250" height="250" fill={isGold ? gold : cell} />;
        }),
      )}
    </svg>
  );
}

type LogoProps = {
  locale: Locale;
  tone?: Tone;
  className?: string;
  markClassName?: string;
  showDescriptor?: boolean;
};

export function Logo({ locale, tone = "light", className, markClassName, showDescriptor = true }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <GridMark tone={tone} className={cn("h-9 w-9 shrink-0", markClassName)} />
      <span className="flex flex-col justify-center">
        <span
          className={cn(
            "font-display font-bold leading-none",
            locale === "ar" ? "text-[1.05rem] tracking-normal" : "text-[1.15rem] tracking-[0.2em]",
          )}
        >
          {site.brand}
        </span>
        {showDescriptor ? (
          <span
            className={cn(
              "mt-[0.35rem] leading-none opacity-70",
              locale === "ar"
                ? "text-[0.5625rem] tracking-normal"
                : "text-[0.4375rem] font-medium uppercase tracking-[0.16em]",
            )}
          >
            {site.brandDescriptor[locale]}
          </span>
        ) : null}
      </span>
    </span>
  );
}
