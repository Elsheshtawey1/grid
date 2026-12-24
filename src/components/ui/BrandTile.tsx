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
        "group flex h-20 w-[10.5rem] shrink-0 items-center justify-center border border-line bg-white px-5 transition-colors duration-300 hover:border-gold/70",
        className,
      )}
    >
      <span className="relative block h-9 w-full">
        <Image
          src={brand.logo}
          alt={decorative ? "" : `${brand.name} logo`}
          fill
          sizes="168px"
          className="object-contain"
        />
      </span>
    </div>
  );
}
