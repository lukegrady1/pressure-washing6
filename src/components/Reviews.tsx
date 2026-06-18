import Reveal from "@/components/Reveal";
import { StarIcon } from "@/components/icons";
import { reviews } from "@/lib/content";

interface ReviewsProps {
  /** Cap how many reviews render (the homepage shows a featured few). */
  limit?: number;
}

/**
 * Testimonials. Three cards on desktop; on mobile they become a horizontal
 * snap-scroll carousel so the row never overflows the viewport.
 */
export default function Reviews({ limit }: ReviewsProps) {
  const shown = limit ? reviews.slice(0, limit) : reviews;

  return (
    <section id="reviews" className="section-y bg-white">
      <div className="container-site">
        <Reveal>
          <div className="max-w-2xl">
            <p className="eyebrow">Our reviews</p>
            <h2 className="h2-super mt-4 text-teal-700">
              In Our Corner —{" "}
              <span className="text-brand-red">For Good.</span>
            </h2>
          </div>
        </Reveal>

        <div className="-mx-6 mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
          {shown.map((review, i) => (
            <Reveal
              key={review.name}
              delay={i * 90}
              className="min-w-[82%] snap-center sm:min-w-[60%] md:min-w-0"
            >
              <figure className="flex h-full flex-col rounded-card border border-teal-100 bg-paper p-7 shadow-[0_6px_24px_rgba(1,51,59,0.06)]">
                <div className="flex gap-1 text-brand-red" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <StarIcon key={s} className="h-5 w-5" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 font-body text-[17px] italic leading-relaxed text-teal-700">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6">
                  <p className="font-display text-[22px] leading-none tracking-[0.02em] text-teal-700">
                    {review.name}
                  </p>
                  <p className="mt-1 font-body text-sm text-muted">
                    {review.role}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
