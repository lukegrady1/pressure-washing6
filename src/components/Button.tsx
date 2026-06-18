import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "@/components/icons";

interface ButtonProps {
  href: string;
  variant?: "primary" | "accent" | "ghost";
  /** Show the circular arrow chip on the right (default true). */
  withArrow?: boolean;
  className?: string;
  children: ReactNode;
}

const base =
  "group inline-flex items-center gap-2.5 whitespace-nowrap font-display text-[18px] tracking-[0.03em] " +
  "px-6 py-3 rounded-pill transition-[transform,background-color,color] duration-150 " +
  "hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 " +
  "focus-visible:ring-brand-red focus-visible:ring-offset-2";

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "bg-teal-700 text-paper hover:bg-teal-900",
  accent: "bg-brand-red text-paper hover:bg-brand-red2",
  ghost:
    "bg-transparent text-teal-700 ring-2 ring-inset ring-teal-700 hover:bg-teal-700 hover:text-paper",
};

const chip: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "bg-paper/15 text-paper",
  accent: "bg-paper/20 text-paper",
  ghost: "bg-teal-700/10 text-current group-hover:bg-paper/20",
};

/**
 * Pill CTA. Internal/anchor links use next/link; `tel:`/`mailto:`/external
 * links fall back to a plain anchor so they behave correctly.
 */
export default function Button({
  href,
  variant = "primary",
  withArrow = true,
  className = "",
  children,
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;
  const isExternal = /^(https?:|tel:|mailto:)/.test(href);

  const inner = (
    <>
      <span>{children}</span>
      {withArrow && (
        <span
          className={`grid h-6 w-6 place-items-center rounded-full transition-transform duration-150 group-hover:translate-x-0.5 ${chip[variant]}`}
        >
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      )}
    </>
  );

  if (isExternal) {
    return (
      <a href={href} className={classes}>
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}
