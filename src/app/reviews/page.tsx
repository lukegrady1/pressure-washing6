import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reviews from "@/components/Reviews";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import { StarIcon } from "@/components/icons";
import { business, reviews } from "@/lib/content";

export const metadata: Metadata = {
  title: `Reviews — ${business.name}`,
  description: `${business.reviewCount}+ five-star reviews. See what ${business.regionShort} homeowners and businesses say about ${business.name}.`,
};

export default function ReviewsPage() {
  const stats = [
    { value: "5.0", label: "Average rating" },
    { value: `${business.reviewCount}+`, label: "Five-star reviews" },
    { value: "100%", label: "Satisfaction guarantee" },
  ];

  return (
    <>
      <PageHero
        eyebrow="Our reviews"
        title="What Our Neighbors"
        accent="Say"
        subtitle={`We've earned ${business.reviewCount}+ five-star reviews the only way that lasts — one knockout clean at a time.`}
        crumb="Reviews"
      />

      {/* Rating summary band */}
      <section className="bg-teal-100/40 py-12">
        <div className="container-site grid gap-8 sm:grid-cols-3">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 80}>
              <div className="text-center">
                {i === 0 && (
                  <div className="mb-2 flex justify-center gap-1 text-brand-red">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <StarIcon key={s} className="h-5 w-5" />
                    ))}
                  </div>
                )}
                <p className="font-display text-[52px] leading-none text-teal-700">
                  {stat.value}
                </p>
                <p className="mt-1 font-body text-sm uppercase tracking-[0.1em] text-muted">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Full set of reviews */}
      <Reviews />
      <p className="sr-only">{reviews.length} reviews shown.</p>

      <CtaBand
        variant="final"
        eyebrow="Join the winners' circle"
        heading="Ready to Write Your Own"
        accent="Five-Star Story?"
        subtext="See why your neighbors keep coming back. Get your free written estimate today."
      />
    </>
  );
}
