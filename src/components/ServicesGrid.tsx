import Reveal from "@/components/Reveal";
import ServiceCard from "@/components/ServiceCard";
import { business, services } from "@/lib/content";

/**
 * "Everything Outside Your Home — Handled": positioning statement + a grid of
 * service cards.
 */
export default function ServicesGrid() {
  return (
    <section id="services" className="section-y bg-white">
      <div className="container-site">
        <Reveal>
          <div className="max-w-3xl">
            <p className="eyebrow">What we clean</p>
            <h2 className="h2-super mt-4 text-teal-700">
              Everything Outside Your Home —{" "}
              <span className="text-brand-red">Handled.</span>
            </h2>
            <p className="mt-5 max-w-2xl font-body text-lg leading-relaxed text-muted">
              {business.name} is {business.regionShort}&rsquo;s premier
              family-owned exterior cleaning specialist — the team that treats
              your home like their own, from the first quote to the final
              walkthrough.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={i * 90}>
              <ServiceCard {...service} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
