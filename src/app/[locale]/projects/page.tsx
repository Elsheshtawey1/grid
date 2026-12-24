import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/contact/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { projects } from "@/content/projects";
import { getDictionary } from "@/dictionaries";
import { assertLocale } from "@/lib/page";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { cn } from "@/lib/cn";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = assertLocale((await params).locale);
  const dict = getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: "/projects",
    title: dict.meta.projects.title,
    description: dict.meta.projects.description,
    ogPage: "projects",
  });
}

export default async function ProjectsPage({ params }: PageProps) {
  const locale = assertLocale((await params).locale);
  const dict = getDictionary(locale);
  const copy = dict.projects;
  const labels = copy.detailLabels;

  return (
    <>
      <PageHeader
        locale={locale}
        dict={dict}
        label={copy.header.label}
        title={copy.header.title}
        number={copy.header.number}
        current={dict.nav.projects}
      />

      <section aria-labelledby="projects-intro" className="bg-white py-20 lg:py-24">
        <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              label={copy.intro.label}
              title={<span id="projects-intro">{copy.intro.statement}</span>}
              titleClassName="text-[clamp(1.6rem,1.1rem+1.6vw,2.4rem)]"
            />
          </div>
          <div className="lg:col-span-5 lg:pt-14">
            <p className="body-copy max-w-xl text-[0.9375rem] md:text-base">{copy.intro.body}</p>
          </div>
        </div>
      </section>

      <section aria-label={dict.nav.projects} className="bg-white pb-20 lg:pb-24">
        <div className="shell space-y-20 lg:space-y-28">
          {projects.map((project, index) => {
            const details = [
              { label: labels.type, value: project.type[locale] },
              { label: labels.scope, value: project.scope[locale] },
              ...(project.client ? [{ label: labels.client, value: project.client }] : []),
              ...(project.owner ? [{ label: labels.owner, value: project.owner }] : []),
              { label: labels.year, value: project.year },
              { label: labels.location, value: project.location[locale] },
            ];

            return (
              <Reveal key={project.id}>
                <article
                  id={project.id}
                  className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14"
                >
                  <div
                    className={cn(
                      "relative overflow-hidden bg-mist lg:col-span-7",
                      index % 2 === 1 && "lg:order-2",
                    )}
                  >
                    <div className="relative aspect-4/3">
                      <Image
                        src={project.image}
                        alt={project.alt[locale]}
                        width={project.imageWidth}
                        height={project.imageHeight}
                        priority={index === 0}
                        sizes="(min-width: 1024px) 58vw, 100vw"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  <div className={cn("lg:col-span-5", index % 2 === 1 && "lg:order-1")}>
                    <span className="eyebrow text-gold" dir="ltr">
                      {project.year}
                    </span>
                    <h2 className="display mt-3 text-2xl text-navy lg:text-[2.25rem]">{project.name}</h2>
                    <p className="mt-2 text-sm text-body">{project.location[locale]}</p>

                    <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-7">
                      {details.map((detail) => (
                        <div key={detail.label}>
                          <dt className="text-[0.625rem] uppercase tracking-[0.14em] text-body rtl:tracking-normal">
                            {detail.label}
                          </dt>
                          <dd className="mt-1.5 text-sm font-medium text-navy">{detail.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="shell mt-16">
          <p className="border-t border-line pt-6 text-xs leading-relaxed text-body">{copy.note}</p>
        </div>
      </section>

      <CtaBand locale={locale} dict={dict} />

      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: dict.nav.home, path: "" },
          { name: dict.nav.projects, path: "/projects" },
        ])}
      />
    </>
  );
}
