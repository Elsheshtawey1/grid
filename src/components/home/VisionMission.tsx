import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/dictionaries";

export function VisionMission({ dict }: { dict: Dictionary }) {
  const copy = dict.home.vision;

  const panels = [
    { title: copy.visionTitle, body: copy.vision },
    { title: copy.missionTitle, body: copy.mission },
  ];

  return (
    <section aria-labelledby="vision-heading" className="bg-mist py-20 lg:py-28">
      <div className="shell">
        <SectionHeading
          label={copy.label}
          title={<span id="vision-heading">{copy.title}</span>}
          className="max-w-3xl"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {panels.map((panel, index) => (
            <Reveal key={panel.title} delay={index * 0.08}>
              <article className="h-full border-s-2 border-gold bg-white p-8 lg:p-10">
                <h3 className="eyebrow text-navy/60">{panel.title}</h3>
                <p className="mt-5 font-display text-[1.15rem] leading-relaxed text-navy lg:text-[1.35rem]">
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
