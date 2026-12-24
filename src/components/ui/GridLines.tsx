import { cn } from "@/lib/cn";

/** The architectural grid that runs through the layout. Purely decorative. */
export function GridLines({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const color = tone === "light" ? "bg-white" : "bg-navy";
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 hidden md:block", className)}>
      <div className="shell relative h-full">
        <div className={cn("absolute inset-y-0 start-0 w-px opacity-[0.08]", color)} />
        <div className={cn("absolute inset-y-0 start-[33.333%] w-px opacity-[0.08]", color)} />
        <div className={cn("absolute inset-y-0 start-[66.666%] w-px opacity-[0.08]", color)} />
        <div className={cn("absolute inset-y-0 end-0 w-px opacity-[0.08]", color)} />
      </div>
    </div>
  );
}
