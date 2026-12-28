import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/dictionaries";

export function VisionMission({ dict }: { dict: Dictionary }) {
  const copy = dict.home.vision;

  const panels = [
    { index: "01", title: copy.visionTitle, body: copy.vision },
    { index: "02", title: copy.missionTitle, body: copy.mission },
  ];

  return (
    <section aria-labelledby="vision-heading" className="border-y border-line bg-mist py-20 lg:py-28">
      <div className="shell">
        <SectionHeading
          label={copy.label}
          title={<span id="vision-heading">{copy.title}</span>}
          className="max-w-3xl"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
          {panels.map((panel, index) => (
            <Reveal key={panel.title} delay={index * 0.08}>
              <article className="group relative flex h-full flex-col justify-between border border-line bg-white p-8 transition-all duration-300 hover:border-gold/70 hover:shadow-[0_14px_36px_rgba(16,43,73,0.06)] lg:p-10">
                <span
                  aria-hidden
                  className="absolute inset-y-0 start-0 w-[3px] bg-gold transition-all duration-300 group-hover:w-1"
                />
                <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
                  <h3 className="eyebrow text-navy/70">{panel.title}</h3>
                  <span className="font-display text-sm font-semibold text-gold" dir="ltr">
                    {panel.index}
                  </span>
                </div>
                <p className="mt-6 font-display text-[1.15rem] leading-relaxed text-navy lg:text-[1.35rem]">
                  {panel.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
