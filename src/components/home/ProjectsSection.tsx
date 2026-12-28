import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ActionLink } from "@/components/ui/ActionLink";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects } from "@/content/projects";
import { localePath, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/dictionaries";

export function ProjectsSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const copy = dict.home.projects;
  const [feature, ...rest] = projects;

  return (
    <section aria-labelledby="projects-heading" className="bg-white py-20 lg:py-28">
      <div className="shell">
        <SectionHeading
          label={copy.label}
          title={<span id="projects-heading">{copy.title}</span>}
          body={copy.body}
          action={
            <ActionLink href={localePath(locale, "/projects")} variant="outline-dark">
              {dict.cta.viewProjects}
            </ActionLink>
          }
        />

        <Reveal className="mt-14">
          <ProjectCard project={feature} locale={locale} dict={dict} variant="feature" />
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:mt-10 lg:gap-8">
          {rest.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.08}>
              <ProjectCard project={project} locale={locale} dict={dict} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
