import Image from "next/image";
import { MapPin } from "lucide-react";
import type { Project } from "@/content/projects";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/dictionaries";
import { cn } from "@/lib/cn";

type ProjectCardProps = {
  project: Project;
  locale: Locale;
  dict: Dictionary;
  variant?: "card" | "feature";
  className?: string;
  priority?: boolean;
};

export function ProjectCard({
  project,
  locale,
  dict,
  variant = "card",
  className,
  priority = false,
}: ProjectCardProps) {
  const labels = dict.projects.detailLabels;

  const details = [
    { label: labels.type, value: project.type[locale] },
    { label: labels.scope, value: project.scope[locale] },
    ...(project.client ? [{ label: labels.client, value: project.client }] : []),
    ...(project.owner ? [{ label: labels.owner, value: project.owner }] : []),
    { label: labels.year, value: project.year },
  ];

  if (variant === "feature") {
    return (
      <article
        className={cn(
          "group relative grid overflow-hidden border border-line bg-white transition-all duration-500 hover:border-navy/25 hover:shadow-[0_20px_50px_rgba(16,43,73,0.08)] lg:grid-cols-12",
          className,
        )}
      >
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100 rtl:origin-right"
        />

        <div className="relative aspect-16/11 overflow-hidden bg-mist lg:col-span-7 lg:aspect-auto lg:min-h-[26rem]">
          <Image
            src={project.image}
            alt={project.alt[locale]}
            width={project.imageWidth}
            height={project.imageHeight}
            priority={priority}
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-navy/35 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-40"
          />
          <div className="absolute bottom-4 start-4 inline-flex items-center gap-2 bg-navy/90 px-3 py-1.5 text-[0.6875rem] font-semibold tracking-[0.14em] text-gold backdrop-blur-sm" dir="ltr">
            {project.year}
          </div>
        </div>

        <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-5 lg:p-11">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-body">
              <MapPin aria-hidden className="h-3.5 w-3.5 shrink-0 text-gold" />
              <span>{project.location[locale]}</span>
            </div>
            <h3 className="display mt-3 text-2xl text-navy lg:text-[2rem]">{project.name}</h3>
          </div>

          <dl className="mt-8 divide-y divide-line border-y border-line">
            {details.map((detail) => (
              <div key={detail.label} className="flex items-baseline justify-between gap-4 py-3.5">
                <dt className="text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-body rtl:tracking-normal">
                  {detail.label}
                </dt>
                <dd className="text-end text-sm font-semibold text-navy">{detail.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </article>
    );
  }

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden border border-line bg-white transition-all duration-500 hover:-translate-y-1 hover:border-navy/25 hover:shadow-[0_18px_44px_rgba(16,43,73,0.08)]",
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100 rtl:origin-right"
      />

      <div className="relative aspect-4/3 overflow-hidden bg-mist">
        <Image
          src={project.image}
          alt={project.alt[locale]}
          width={project.imageWidth}
          height={project.imageHeight}
          priority={priority}
          sizes="(min-width: 1024px) 46vw, 100vw"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-navy/30 via-transparent to-transparent opacity-50 transition-opacity duration-500 group-hover:opacity-30"
        />
        <span
          className="absolute bottom-3 start-3 bg-navy/90 px-2.5 py-1 text-[0.625rem] font-semibold tracking-[0.14em] text-gold backdrop-blur-sm"
          dir="ltr"
        >
          {project.year}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
        <div>
          <h3 className="text-xl font-semibold text-navy transition-colors duration-300 group-hover:text-navy-mid">
            {project.name}
          </h3>
          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-body">
            <MapPin aria-hidden className="h-3.5 w-3.5 shrink-0 text-gold" />
            <span>{project.location[locale]}</span>
          </p>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-5 text-sm">
          {details
            .filter((detail) => detail.label !== labels.year)
            .map((detail) => (
              <div key={detail.label}>
                <dt className="text-[0.625rem] font-medium uppercase tracking-[0.14em] text-body rtl:tracking-normal">
                  {detail.label}
                </dt>
                <dd className="mt-1 font-medium text-navy">{detail.value}</dd>
              </div>
            ))}
        </dl>
      </div>
    </article>
  );
}
