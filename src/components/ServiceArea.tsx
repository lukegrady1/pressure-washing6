import Reveal from "@/components/Reveal";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import { areaResult, business, serviceAreas } from "@/lib/content";

/**
 * Service area: positioning copy + a two-column list of neighborhoods beside a
 * second before/after slider.
 */
export default function ServiceArea() {
  return (
    <section id="areas" className="section-y bg-teal-100/40">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow">Where we work</p>
          <h2 className="h2-super mt-4 text-teal-700">
            Proudly Serving{" "}
            <span className="text-brand-red">{business.regionShort}.</span>
          </h2>
          <p className="mt-5 max-w-md font-body text-lg leading-relaxed text-muted">
            Based in {business.basedIn}, we bring championship-level results to
            driveways, homes and patios all across the {business.regionShort}{" "}
            metro.
          </p>

          <ul className="mt-7 grid grid-cols-2 gap-x-6 gap-y-2.5">
            {serviceAreas.map((area) => (
              <li
                key={area}
                className="flex items-center gap-2 font-body text-teal-700"
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rotate-45 bg-brand-red"
                />
                {area}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <BeforeAfterSlider {...areaResult} />
        </Reveal>
      </div>
    </section>
  );
}
