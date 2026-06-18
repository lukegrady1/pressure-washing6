import Link from "next/link";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  /** Optional word(s) appended in the red accent color. */
  accent?: string;
  subtitle?: string;
  /** Current page label for the breadcrumb. */
  crumb: string;
}

/**
 * Reusable dark-teal page banner used at the top of every sub-page. Sits under
 * the fixed header (padding clears the 5rem header) and keeps the boxing
 * throughline with the condensed display headline + red accent word.
 */
export default function PageHero({
  eyebrow,
  title,
  accent,
  subtitle,
  crumb,
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-teal-900 pt-32 pb-16 text-paper md:pt-40 md:pb-20">
      {/* faint ring-rope accent lines */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-24 -z-10 space-y-2 opacity-30"
      >
        <div className="h-px w-full bg-teal-700" />
        <div className="h-px w-full bg-teal-700" />
      </div>

      <div className="container-site">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="h1-hero mt-4 max-w-3xl text-paper">
          {title}
          {accent && <span className="text-brand-red"> {accent}</span>}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-2xl font-body text-base leading-relaxed text-teal-100/90 md:text-lg">
            {subtitle}
          </p>
        )}

        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mt-8 flex items-center gap-2 font-body text-sm text-teal-100/70"
        >
          <Link href="/" className="transition-colors hover:text-brand-red">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-paper">{crumb}</span>
        </nav>
      </div>
    </section>
  );
}
