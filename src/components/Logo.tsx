import { business } from "@/lib/content";

interface LogoProps {
  /** "light" for dark backgrounds (hero/footer), "dark" for white headers. */
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Wordmark + a small boxing-glove mark. Two colorways: a light variant for
 * dark sections (hero, footer) and a dark variant for the solid white header.
 */
export default function Logo({ variant = "dark", className = "" }: LogoProps) {
  const wordColor = variant === "light" ? "text-paper" : "text-teal-700";

  const subColor = variant === "light" ? "text-teal-100" : "text-muted";

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap ${className}`}>
      <GloveMark className="h-9 w-9 shrink-0" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[26px] leading-none tracking-[0.02em] ${wordColor}`}
        >
          {business.shortName}
          <span className="text-brand-red">.</span>
        </span>
        <span
          className={`mt-1 font-body text-[10px] font-semibold uppercase tracking-[0.28em] ${subColor}`}
        >
          Pro Wash
        </span>
      </span>
    </span>
  );
}

/** Simple boxing-glove emblem in a teal disc with a red glove. */
function GloveMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      role="img"
      aria-label={`${business.name} logo`}
    >
      <circle cx="20" cy="20" r="20" fill="#01333b" />
      <path
        d="M14 12c-2.6 0-4.5 2.1-4.5 4.8 0 1.2.4 2.2 1 3.1l-.9 6.3c-.1.9.6 1.8 1.6 1.8h9.1c1 0 1.8-.7 1.9-1.7l.3-2.3c2.6-.3 4.5-2.4 4.5-5.1V15c0-1-.8-1.8-1.8-1.8s-1.8.8-1.8 1.8v2"
        fill="#e0533d"
      />
      <path d="M14 12c2.4 0 4 1.7 4.4 4" stroke="#01333b" strokeWidth="1.6" fill="none" />
    </svg>
  );
}
