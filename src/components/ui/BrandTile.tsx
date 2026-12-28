import Image from "next/image";
import type { Brand } from "@/content/brands";
import { cn } from "@/lib/cn";

export function BrandTile({
  brand,
  className,
  decorative = false,
}: {
  brand: Brand;
  className?: string;
  decorative?: boolean;
}) {
  return (
    <div
      className={cn(
        "group relative flex h-20 w-[11rem] shrink-0 items-center justify-center border border-line bg-white px-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/80 hover:shadow-[0_10px_24px_rgba(16,43,73,0.07)]",
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100 rtl:origin-right"
      />
      <span className="relative block h-9 w-full">
        <Image
          src={brand.logo}
          alt={decorative ? "" : `${brand.name} logo`}
          fill
          sizes="176px"
          className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </span>
    </div>
  );
}
