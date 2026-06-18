import Reveal from "@/components/Reveal";
import { processSteps } from "@/lib/content";

/**
 * "Knock Out Dirt" — a 4-step numbered process. Horizontal on desktop with a
 * dashed connector behind the number badges; stacks vertically on mobile.
 */
export default function Process() {
  return (
    <section id="process" className="section-y bg-white">
      <div className="container-site">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">How it works</p>
            <h2 className="h2-super mt-4 text-teal-700">
              How We <span className="text-brand-red">Knock Out</span> Dirt
            </h2>
          </div>
        </Reveal>

        <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          {/* Dashed connector behind the badges (desktop only) */}
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 top-7 hidden border-t-2 border-dashed border-teal-100 md:block"
          />

          {processSteps.map((step, i) => (
            <li key={step.n} className="relative">
              <Reveal delay={i * 90} className="flex flex-col items-center text-center md:items-start md:text-left">
                <span className="relative z-10 grid h-14 w-14 place-items-center rounded-full bg-brand-red font-display text-[28px] text-paper shadow-[0_6px_18px_rgba(224,83,61,0.4)]">
                  {step.n}
                </span>
                <h3 className="mt-5 font-display text-[26px] leading-tight tracking-[0.02em] text-teal-700">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-xs font-body text-[15px] leading-relaxed text-muted">
                  {step.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
