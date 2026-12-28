import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GridLines } from "@/components/ui/GridLines";
import type { Dictionary } from "@/dictionaries";

export function ValuesGrid({ dict }: { dict: Dictionary }) {
  const copy = dict.home.values;

  return (
    <section aria-labelledby="values-heading" className="relative overflow-hidden bg-navy py-20 text-white lg:py-28">
      <div aria-hidden className="arch-grid-dark pointer-events-none absolute inset-0 opacity-60" />
      <GridLines />
      <div className="shell relative">
        <SectionHeading
          tone="dark"
          label={copy.label}
          title={<span id="values-heading">{copy.title}</span>}
          className="max-w-3xl"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3 lg:gap-8">
          {copy.items.map((item, index) => (
            <Reveal key={item.index} delay={index * 0.08}>
              <div className="group relative h-full border border-white/12 bg-white/[0.03] p-7 transition-all duration-300 hover:border-gold/50 hover:bg-white/[0.06] lg:p-8">
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100 rtl:origin-right"
                />
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl font-semibold text-gold" dir="ltr">
                    {item.index}
                  </span>
                  <span aria-hidden className="h-2 w-2 bg-white/15 transition-colors duration-300 group-hover:bg-gold" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
