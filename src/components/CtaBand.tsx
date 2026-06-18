import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import { PhoneIcon } from "@/components/icons";
import { business, PRIMARY_CTA, CTA_HREF } from "@/lib/content";

interface CtaBandProps {
  /** "mid" = compact split band; "final" = tall closing band with eyebrow. */
  variant?: "mid" | "final";
  eyebrow?: string;
  /** Heading with the punch word wrapped — pass via `accent`. */
  heading: string;
  accent?: string;
  subtext?: string;
  id?: string;
}

/**
 * Dark-teal call-to-action band. Reused as the mid-page nudge and the final
 * closing section (the boxing throughline carries into the copy).
 */
export default function CtaBand({
  variant = "mid",
  eyebrow,
  heading,
  accent,
  subtext,
  id,
}: CtaBandProps) {
  const isFinal = variant === "final";

  return (
    <section
      id={id}
      className={`bg-teal-900 text-paper ${isFinal ? "section-y" : "py-14"}`}
    >
      <div
        className={`container-site ${
          isFinal
            ? "flex flex-col items-center text-center"
            : "flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left"
        }`}
      >
        <Reveal className={isFinal ? "flex flex-col items-center" : ""}>
          {eyebrow && <p className="eyebrow justify-center">{eyebrow}</p>}
          <h2
            className={`${
              isFinal ? "h2-super mt-4 max-w-3xl" : "h3-card max-w-xl"
            } text-paper`}
          >
            {heading}
            {accent && <span className="text-brand-red"> {accent}</span>}
          </h2>
          {subtext && (
            <p
              className={`mt-4 font-body leading-relaxed text-teal-100/90 ${
                isFinal ? "max-w-xl text-lg" : "max-w-md"
              }`}
            >
              {subtext}
            </p>
          )}
        </Reveal>

        <Reveal
          delay={120}
          className={`flex flex-col items-center gap-4 sm:flex-row ${
            isFinal ? "mt-9" : "shrink-0"
          }`}
        >
          <Button href={CTA_HREF} variant="accent">
            {PRIMARY_CTA}
          </Button>
          <a
            href={business.phoneHref}
            className="inline-flex items-center gap-2 font-display text-[20px] tracking-[0.04em] text-paper transition-colors hover:text-brand-red"
          >
            <PhoneIcon className="h-5 w-5" />
            {business.phoneDisplay}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
