import Image from "next/image";
import Button from "@/components/Button";
import { StarIcon } from "@/components/icons";
import { business, PRIMARY_CTA, CTA_HREF } from "@/lib/content";

/**
 * Full-bleed dark-teal hero. A darkened home-exterior backdrop sits under a
 * teal overlay so the white condensed headline pops. The header floats over
 * this section (transparent → solid on scroll).
 */
export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[88vh] items-center overflow-hidden bg-teal-900 pt-20 text-paper"
    >
      {/* Backdrop */}
      <Image
        src="/images/hero-bg.svg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover"
      />
      {/* Teal wash for contrast */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-teal-900/80 via-teal-900/55 to-teal-900/90" />

      <div className="container-site flex flex-col items-center py-20 text-center">
        {/* Eyebrow with rating */}
        <p className="mb-6 inline-flex items-center gap-2 rounded-pill bg-white/10 px-4 py-1.5 text-sm font-medium text-teal-100 ring-1 ring-white/15">
          <span className="flex text-brand-red">
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} className="h-3.5 w-3.5" />
            ))}
          </span>
          Over {business.reviewCount}+ Five-Star Reviews
        </p>

        <h1 className="h1-hero max-w-3xl text-paper">
          Want Knockout Results?{" "}
          <span className="text-brand-red">Choose a Champ.</span>
        </h1>

        <p className="mt-5 max-w-xl text-balance font-body text-base leading-relaxed text-teal-100/90 md:text-lg">
          Championship-level pressure washing, house washing and paver sealing
          in {business.region}. Family owned, licensed &amp; insured — no
          pressure, just results.
        </p>

        <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row">
          <Button href={CTA_HREF} variant="accent">
            {PRIMARY_CTA}
          </Button>
          <a
            href={business.phoneHref}
            className="font-display text-[20px] tracking-[0.04em] text-paper underline-offset-4 transition-colors hover:text-brand-red hover:underline"
          >
            or call {business.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Faint ring-rope accent at the base */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-red/50 to-transparent"
      />
    </section>
  );
}
