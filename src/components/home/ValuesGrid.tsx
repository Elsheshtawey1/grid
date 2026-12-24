import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GridLines } from "@/components/ui/GridLines";
import type { Dictionary } from "@/dictionaries";

export function ValuesGrid({ dict }: { dict: Dictionary }) {
  const copy = dict.home.values;

  return (
    <section aria-labelledby="values-heading" className="relative overflow-hidden bg-navy py-20 text-white lg:py-28">
      <GridLines />
      <div className="shell relative">
        <SectionHeading
          tone="dark"
          label={copy.label}
          title={<span id="values-heading">{copy.title}</span>}
          className="max-w-3xl"
        />

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {copy.items.map((item, index) => (
            <Reveal key={item.index} delay={index * 0.08}>
              <div className="border-t border-white/15 pt-7">
                <span className="font-display text-3xl font-semibold text-gold" dir="ltr">
                  {item.index}
                </span>
                <h3 className="mt-5 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
