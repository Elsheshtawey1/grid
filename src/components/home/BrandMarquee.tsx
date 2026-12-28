import { SectionHeading } from "@/components/ui/SectionHeading";
import { ActionLink } from "@/components/ui/ActionLink";
import { BrandTile } from "@/components/ui/BrandTile";
import { allBrands } from "@/content/brands";
import { localePath, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/dictionaries";

export function BrandMarquee({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const copy = dict.home.brands;

  return (
    <section aria-labelledby="brands-heading" className="border-y border-line bg-mist py-20 lg:py-24">
      <div className="shell">
        <SectionHeading
          label={copy.label}
          title={<span id="brands-heading">{copy.title}</span>}
          body={copy.body}
          action={
            <ActionLink href={localePath(locale, "/brands")} variant="outline-dark">
              {dict.cta.viewBrands}
            </ActionLink>
          }
        />
      </div>

      <div className="marquee marquee-fade mt-12 overflow-hidden py-2">
        <div className="marquee-track gap-3.5">
          <ul className="flex gap-3.5 pe-3.5">
            {allBrands.map((brand) => (
              <li key={brand.logo}>
                <BrandTile brand={brand} />
              </li>
            ))}
          </ul>
          <ul aria-hidden className="flex gap-3.5 pe-3.5 motion-reduce:hidden">
            {allBrands.map((brand) => (
              <li key={`${brand.logo}-clone`}>
                <BrandTile brand={brand} decorative />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
