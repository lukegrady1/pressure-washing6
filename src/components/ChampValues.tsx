import Reveal from "@/components/Reveal";
import { champValues } from "@/lib/content";

/**
 * "The Champ Difference" — five letter blocks spelling C.H.A.M.P., each a big
 * Bebas Neue initial over a short value statement.
 */
export default function ChampValues() {
  return (
    <section className="section-y bg-teal-700 text-paper">
      <div className="container-site">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">Why we win</p>
            <h2 className="h2-super mt-4 text-paper">
              The <span className="text-brand-red">Champ</span> Difference
            </h2>
            <p className="mt-5 font-body text-lg leading-relaxed text-teal-100/90">
              Five things we never take a round off on.
            </p>
          </div>
        </Reveal>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-card bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
          {champValues.map((value, i) => (
            <li key={value.letter} className="flex bg-teal-700">
              <Reveal delay={i * 70} className="flex h-full w-full flex-col p-7">
                <span className="font-display text-[64px] leading-none text-brand-red">
                  {value.letter}
                </span>
                <h3 className="mt-3 font-display text-[24px] leading-tight tracking-[0.02em] text-paper">
                  {value.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-teal-100/85">
                  {value.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
