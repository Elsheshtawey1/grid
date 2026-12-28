import type { Metadata } from "next";
import Image from "next/image";
import { MapPin } from "lucide-react";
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
          <div className="lg:col-span-5 lg:pt-12">
            <p className="body-copy max-w-xl text-[0.9375rem] md:text-base">{copy.intro.body}</p>
          </div>
        </div>
      </section>

      <section aria-label={dict.nav.projects} className="bg-white pb-20 lg:pb-24">
        <div className="shell space-y-12 lg:space-y-16">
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
                  className="group relative grid overflow-hidden border border-line bg-white transition-all duration-500 hover:border-navy/25 hover:shadow-[0_20px_50px_rgba(16,43,73,0.08)] lg:grid-cols-12"
                >
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100 rtl:origin-right"
                  />

                  <div
                    className={cn(
                      "relative overflow-hidden bg-mist lg:col-span-7",
                      index % 2 === 1 && "lg:order-2",
                    )}
                  >
                    <div className="relative aspect-4/3 lg:h-full lg:min-h-[25rem] lg:aspect-auto">
                      <Image
                        src={project.image}
                        alt={project.alt[locale]}
                        width={project.imageWidth}
                        height={project.imageHeight}
                        priority={index === 0}
                        sizes="(min-width: 1024px) 58vw, 100vw"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      <span
                        className="absolute bottom-4 start-4 bg-navy/90 px-3 py-1.5 text-[0.6875rem] font-semibold tracking-[0.14em] text-gold backdrop-blur-sm"
                        dir="ltr"
                      >
                        {String(index + 1).padStart(2, "0")} · {project.year}
                      </span>
                    </div>
                  </div>

                  <div className={cn("flex flex-col justify-between p-7 sm:p-9 lg:col-span-5 lg:p-11", index % 2 === 1 && "lg:order-1")}>
                    <div>
                      <p className="flex items-center gap-2 text-xs font-medium text-body">
                        <MapPin aria-hidden className="h-3.5 w-3.5 shrink-0 text-gold" />
                        <span>{project.location[locale]}</span>
                      </p>
                      <h2 className="display mt-3 text-2xl text-navy lg:text-[2.15rem]">{project.name}</h2>
                    </div>

                    <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-7">
                      {details.map((detail) => (
                        <div key={detail.label}>
                          <dt className="text-[0.625rem] font-medium uppercase tracking-[0.14em] text-body rtl:tracking-normal">
                            {detail.label}
                          </dt>
                          <dd className="mt-1.5 text-sm font-semibold text-navy">{detail.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="shell mt-12">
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
