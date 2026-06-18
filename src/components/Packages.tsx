import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import { CheckIcon } from "@/components/icons";
import { packages, PRIMARY_CTA, CTA_HREF } from "@/lib/content";

/**
 * Three-tier pricing packages, themed as boxing rounds (Jab / Combo / Title
 * Bout). The featured middle tier is lifted and inverted to draw the eye.
 */
export default function Packages() {
  return (
    <section id="packages" className="section-y bg-teal-100/40">
      <div className="container-site">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">Packages</p>
            <h2 className="h2-super mt-4 text-teal-700">
              Pick Your <span className="text-brand-red">Fight.</span>
            </h2>
            <p className="mt-5 font-body text-lg leading-relaxed text-muted">
              Transparent, bundled pricing. Every package is backed by our
              written satisfaction guarantee.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {packages.map((pkg, i) => {
            const featured = pkg.featured;
            return (
              <Reveal key={pkg.name} delay={i * 90} className="flex">
                <div
                  className={`flex w-full flex-col rounded-card p-7 shadow-[0_8px_30px_rgba(1,51,59,0.10)] ${
                    featured
                      ? "bg-teal-900 text-paper ring-2 ring-brand-red lg:-my-3 lg:py-10"
                      : "bg-white text-teal-700"
                  }`}
                >
                  {featured && (
                    <span className="mb-3 inline-flex w-fit rounded-pill bg-brand-red px-3 py-1 font-body text-[12px] font-semibold uppercase tracking-[0.12em] text-paper">
                      Most popular
                    </span>
                  )}
                  <h3 className="font-display text-[34px] leading-none tracking-[0.02em]">
                    {pkg.name}
                  </h3>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-display text-[44px] leading-none text-brand-red">
                      {pkg.price}
                    </span>
                    <span
                      className={`font-body text-sm ${
                        featured ? "text-teal-100/80" : "text-muted"
                      }`}
                    >
                      {pkg.cadence}
                    </span>
                  </div>
                  <p
                    className={`mt-4 font-body text-[15px] leading-relaxed ${
                      featured ? "text-teal-100/90" : "text-muted"
                    }`}
                  >
                    {pkg.blurb}
                  </p>

                  <ul className="mt-6 flex-1 space-y-3">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                        <span
                          className={`font-body text-[15px] ${
                            featured ? "text-teal-100/90" : "text-teal-700"
                          }`}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Button
                      href={CTA_HREF}
                      variant={featured ? "accent" : "ghost"}
                      className="w-full justify-center"
                    >
                      {PRIMARY_CTA}
                    </Button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
