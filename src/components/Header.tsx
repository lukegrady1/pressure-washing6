"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import Button from "@/components/Button";
import { PhoneIcon } from "@/components/icons";
import { business, navLinks, PRIMARY_CTA, CTA_HREF } from "@/lib/content";

/**
 * Sticky header. Transparent over the hero, then gains a solid white
 * background + shadow once the user scrolls. Mobile collapses to a hamburger
 * that opens a full-screen teal overlay menu.
 */
export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // A nav link is "active" when the current route matches it.
  const isActive = (href: string) => {
    const path = href.split("#")[0];
    if (path === "/") return pathname === "/";
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  // Toggle the "solid" state after a small scroll threshold.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile overlay is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const solid = scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid
          ? "bg-white shadow-[0_2px_20px_rgba(1,51,59,0.10)]"
          : "bg-transparent"
      }`}
    >
      <div className="container-site flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          aria-label={`${business.name} home`}
          className="rounded outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
        >
          <Logo variant={solid ? "dark" : "light"} />
        </Link>

        {/* Desktop nav */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 lg:flex xl:gap-7"
        >
          {navLinks.map((link) => (
            <DesktopNavItem
              key={link.label}
              link={link}
              solid={solid}
              active={isActive(link.href)}
            />
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={business.phoneHref}
            className={`hidden items-center gap-2 whitespace-nowrap font-body text-sm font-semibold transition-colors xl:inline-flex ${
              solid ? "text-teal-700 hover:text-brand-red" : "text-paper hover:text-brand-red"
            }`}
          >
            <PhoneIcon className="h-4 w-4 shrink-0" />
            {business.phoneDisplay}
          </a>
          <Button href={CTA_HREF} variant="accent">
            {PRIMARY_CTA}
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
          className={`relative z-50 grid h-11 w-11 place-items-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-brand-red lg:hidden ${
            solid ? "text-teal-700" : "text-paper"
          }`}
        >
          <Burger open={menuOpen} />
        </button>
      </div>

      {/* Mobile full-screen overlay */}
      <div
        className={`fixed inset-0 z-40 flex flex-col bg-teal-900 transition-opacity duration-300 lg:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile"
          className="flex flex-1 flex-col justify-center gap-6 px-8 pt-20"
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`font-display text-[34px] leading-none tracking-[0.02em] transition-colors hover:text-brand-red ${
                isActive(link.href) ? "text-brand-red" : "text-paper"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-white/10 px-8 py-6">
          <a
            href={business.phoneHref}
            className="mb-4 flex items-center gap-2 font-body font-semibold text-teal-100"
          >
            <PhoneIcon className="h-5 w-5" />
            {business.phoneDisplay}
          </a>
          <Button
            href={CTA_HREF}
            variant="accent"
            className="w-full justify-center"
          >
            {PRIMARY_CTA}
          </Button>
        </div>
      </div>
    </header>
  );
}

/** Desktop nav link with an optional hover dropdown. */
function DesktopNavItem({
  link,
  solid,
  active,
}: {
  link: (typeof navLinks)[number];
  solid: boolean;
  active: boolean;
}) {
  const textColor = active
    ? "text-brand-red"
    : solid
      ? "text-teal-700"
      : "text-paper";
  const current = active ? ("page" as const) : undefined;

  if (!link.children) {
    return (
      <Link
        href={link.href}
        aria-current={current}
        className={`relative whitespace-nowrap font-body text-[15px] font-medium transition-colors hover:text-brand-red ${textColor} after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:bg-brand-red after:transition-all hover:after:w-full ${
          active ? "after:w-full" : "after:w-0"
        }`}
      >
        {link.label}
      </Link>
    );
  }

  return (
    <div className="group relative">
      <Link
        href={link.href}
        aria-current={current}
        className={`inline-flex items-center gap-1 whitespace-nowrap font-body text-[15px] font-medium transition-colors hover:text-brand-red ${textColor}`}
      >
        {link.label}
        <svg
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5 transition-transform group-hover:rotate-180"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
      <div className="invisible absolute left-1/2 top-full z-10 min-w-[210px] -translate-x-1/2 pt-3 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
        <ul className="overflow-hidden rounded-card bg-white py-2 shadow-[0_12px_40px_rgba(1,51,59,0.18)]">
          {link.children.map((child) => (
            <li key={child.label}>
              <Link
                href={child.href}
                className="block px-5 py-2.5 font-body text-sm text-teal-700 transition-colors hover:bg-teal-100/50 hover:text-brand-red"
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Animated hamburger ⇄ X. */
function Burger({ open }: { open: boolean }) {
  return (
    <span className="relative block h-4 w-6">
      <span
        className={`absolute left-0 block h-0.5 w-6 bg-current transition-all duration-300 ${
          open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
        }`}
      />
      <span
        className={`absolute left-0 top-1/2 block h-0.5 w-6 -translate-y-1/2 bg-current transition-all duration-200 ${
          open ? "opacity-0" : "opacity-100"
        }`}
      />
      <span
        className={`absolute left-0 block h-0.5 w-6 bg-current transition-all duration-300 ${
          open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
        }`}
      />
    </span>
  );
}
