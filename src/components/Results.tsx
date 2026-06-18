import Reveal from "@/components/Reveal";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import { results } from "@/lib/content";

/**
 * "The Scorecard" — dramatic before/after proof. Drag the handle to wipe
 * between the dirty and clean states.
 */
export default function Results() {
  return (
    <section className="section-y bg-teal-100/40">
      <div className="container-site">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">The scorecard</p>
            <h2 className="h2-super mt-4 text-teal-700">
              See the <span className="text-brand-red">Knockout.</span>
            </h2>
            <p className="mt-5 font-body text-lg leading-relaxed text-muted">
              Drag the slider to watch years of grime disappear. Real results,
              every round — no filters, no touch-ups.
            </p>
          </div>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-3xl gap-10">
          {results.map((r, i) => (
            <Reveal key={r.caption} delay={i * 100}>
              <BeforeAfterSlider {...r} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
