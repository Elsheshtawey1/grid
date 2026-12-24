import Image from "next/image";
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
      <article className={cn("group grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12", className)}>
        <div className="relative aspect-16/11 overflow-hidden bg-mist lg:col-span-8">
          <Image
            src={project.image}
            alt={project.alt[locale]}
            width={project.imageWidth}
            height={project.imageHeight}
            priority={priority}
            sizes="(min-width: 1024px) 62vw, 100vw"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className="lg:col-span-4">
          <span className="eyebrow text-gold" dir="ltr">
            {project.year}
          </span>
          <h3 className="display mt-3 text-2xl text-navy lg:text-3xl">{project.name}</h3>
          <p className="mt-2 text-sm text-body">{project.location[locale]}</p>

          <dl className="mt-7 space-y-3.5 border-t border-line pt-6">
            {details.map((detail) => (
              <div key={detail.label} className="flex items-baseline justify-between gap-4">
                <dt className="text-[0.6875rem] uppercase tracking-[0.14em] text-body rtl:tracking-normal">
                  {detail.label}
                </dt>
                <dd className="text-end text-sm font-medium text-navy">{detail.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </article>
    );
  }

  return (
    <article className={cn("group flex h-full flex-col", className)}>
      <div className="relative aspect-4/3 overflow-hidden bg-mist">
        <Image
          src={project.image}
          alt={project.alt[locale]}
          width={project.imageWidth}
          height={project.imageHeight}
          priority={priority}
          sizes="(min-width: 1024px) 46vw, 100vw"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col pt-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-xl font-semibold text-navy">{project.name}</h3>
          <span className="text-xs font-medium text-body" dir="ltr">
            {project.year}
          </span>
        </div>
        <p className="mt-1.5 text-sm text-body">{project.location[locale]}</p>

        <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-line pt-5 text-sm">
          {details
            .filter((detail) => detail.label !== labels.year)
            .map((detail) => (
              <div key={detail.label}>
                <dt className="text-[0.625rem] uppercase tracking-[0.14em] text-body rtl:tracking-normal">
                  {detail.label}
                </dt>
                <dd className="mt-1 text-navy">{detail.value}</dd>
              </div>
            ))}
        </dl>
      </div>
    </article>
  );
}
