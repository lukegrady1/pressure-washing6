import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ServiceArea from "@/components/ServiceArea";
import Results from "@/components/Results";
import CtaBand from "@/components/CtaBand";
import { business } from "@/lib/content";

export const metadata: Metadata = {
  title: `Service Areas — ${business.name}`,
  description: `${business.name} proudly serves ${business.region} and surrounding neighborhoods with professional exterior cleaning. See where we work.`,
};

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Where we work"
        title="Service"
        accent="Areas"
        subtitle={`Based in ${business.basedIn}, we bring a knockout clean to homes and businesses right across the ${business.regionShort} metro.`}
        crumb="Service Areas"
      />

      <ServiceArea />
      <Results />

      <CtaBand
        variant="final"
        eyebrow="Don't see your neighborhood?"
        heading="Just Ask — We're Probably"
        accent="Nearby."
        subtext={`We're always expanding across the ${business.regionShort} area. Reach out and we'll let you know how soon we can be at your door.`}
      />
    </>
  );
}
