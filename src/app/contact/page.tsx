import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import EstimateForm from "@/components/EstimateForm";
import BadgeMarquee from "@/components/BadgeMarquee";
import Reveal from "@/components/Reveal";
import { PhoneIcon, StarIcon } from "@/components/icons";
import { business, serviceAreas } from "@/lib/content";

export const metadata: Metadata = {
  title: `Get a Free Estimate — ${business.name}`,
  description: `Request your free, no-obligation written estimate from ${business.name}. Most quotes are back within one business day.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Free estimate"
        title="Get Your Free"
        accent="Estimate"
        subtitle="Tell us about your property and we'll send a fast, written quote — no pressure, no obligation."
        crumb="Contact"
      />

      <section className="section-y bg-white">
        <div className="container-site grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Form */}
          <Reveal>
            <EstimateForm />
          </Reveal>

          {/* Contact details */}
          <Reveal delay={120}>
            <div className="flex flex-col gap-8">
              <div>
                <p className="eyebrow">Prefer to call?</p>
                <a
                  href={business.phoneHref}
                  className="mt-3 inline-flex items-center gap-3 font-display text-[34px] leading-none tracking-[0.02em] text-teal-700 transition-colors hover:text-brand-red"
                >
                  <PhoneIcon className="h-7 w-7 text-brand-red" />
                  {business.phoneDisplay}
                </a>
                <p className="mt-2 font-body text-muted">
                  Or email{" "}
                  <a
                    href={`mailto:${business.email}`}
                    className="text-brand-red underline-offset-4 hover:underline"
                  >
                    {business.email}
                  </a>
                </p>
              </div>

              <div className="rounded-card bg-teal-100/40 p-6">
                <div className="flex gap-1 text-brand-red">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <StarIcon key={s} className="h-5 w-5" />
                  ))}
                </div>
                <p className="mt-3 font-body text-[15px] leading-relaxed text-teal-700">
                  Rated 5.0 across {business.reviewCount}+ reviews. Licensed,
                  insured and family-owned — every job backed by a written
                  satisfaction guarantee.
                </p>
              </div>

              <div>
                <h2 className="font-display text-[22px] tracking-[0.03em] text-teal-700">
                  Serving {business.regionShort} &amp; nearby
                </h2>
                <p className="mt-2 font-body text-[15px] leading-relaxed text-muted">
                  {serviceAreas.join(" · ")}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <BadgeMarquee />
    </>
  );
}
