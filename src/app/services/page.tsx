import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ServiceDetail from "@/components/ServiceDetail";
import Packages from "@/components/Packages";
import Process from "@/components/Process";
import CtaBand from "@/components/CtaBand";
import { business, services } from "@/lib/content";

export const metadata: Metadata = {
  title: `Services & Packages — ${business.name}`,
  description: `Pressure washing, house washing, paver sealing and commercial cleaning in ${business.region}. Transparent package pricing, all backed by a written guarantee.`,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we clean"
        title="Services &"
        accent="Packages"
        subtitle={`From driveways to whole storefronts, we handle every exterior surface ${business.regionShort} can throw at us — with the right method for each one.`}
        crumb="Services & Packages"
      />

      <div className="bg-white">
        {services.map((service, i) => (
          <ServiceDetail
            key={service.slug}
            service={service}
            reverse={i % 2 === 1}
          />
        ))}
      </div>

      <Packages />
      <Process />

      <CtaBand
        variant="final"
        eyebrow="Stop settling for average"
        heading="Not Sure Which Service You"
        accent="Need?"
        subtext="Tell us about your property and we'll recommend the right round — and put it in writing, free."
      />
    </>
  );
}
