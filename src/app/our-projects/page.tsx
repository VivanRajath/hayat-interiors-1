import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import ProjectsGrid from "@/components/ProjectsGrid";
import AOSInit from "@/components/AOSInit";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Our Projects Portfolio - Interior Design Projects in Bangalore | Hayat Interiors",
  description: "Explore completed apartment and villa interiors by Hayat Interiors across Bangalore.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Homes We've Brought to Life"
        subtitle="A selection of recently completed apartments and villas across Bangalore."
        image="/Alabaster-Home/5.png"
      />
      <section className="container-x py-20 md:py-28">
        <SectionHeading eyebrow="Our Projects" title="Every home tells a different story." />
        <div className="mt-10">
          <ProjectsGrid />
        </div>
      </section>
      <CTABand title="Your home could be next." />
      <AOSInit />
    </>
  );
}
