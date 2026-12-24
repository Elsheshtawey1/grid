import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { IntroSection } from "@/components/home/IntroSection";
import { VisionMission } from "@/components/home/VisionMission";
import { ValuesGrid } from "@/components/home/ValuesGrid";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { BrandMarquee } from "@/components/home/BrandMarquee";
import { ProcessTeaser } from "@/components/home/ProcessTeaser";
import { CtaBand } from "@/components/contact/CtaBand";
import { getDictionary } from "@/dictionaries";
import { assertLocale } from "@/lib/page";
import { buildPageMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = assertLocale((await params).locale);
  const dict = getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: "",
    title: dict.meta.home.title,
    description: dict.meta.home.description,
    ogPage: "home",
  });
}

export default async function HomePage({ params }: PageProps) {
  const locale = assertLocale((await params).locale);
  const dict = getDictionary(locale);

  return (
    <>
      <Hero locale={locale} dict={dict} />
      <IntroSection locale={locale} dict={dict} />
      <VisionMission dict={dict} />
      <ValuesGrid dict={dict} />
      <ServicesSection locale={locale} dict={dict} />
      <ProjectsSection locale={locale} dict={dict} />
      <BrandMarquee locale={locale} dict={dict} />
      <ProcessTeaser locale={locale} dict={dict} />
      <CtaBand locale={locale} dict={dict} />
    </>
  );
}
