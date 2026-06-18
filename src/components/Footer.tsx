import Link from "next/link";
import Logo from "@/components/Logo";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  PhoneIcon,
} from "@/components/icons";
import {
  business,
  services,
  serviceAreas,
  CTA_HREF,
} from "@/lib/content";

/** Dark-teal multi-column footer. */
export default function Footer() {
  const year = 2026; // build-time constant; bump on rebuild

  return (
    <footer className="bg-teal-900 text-teal-100">
      <div className="container-site grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <Link
            href="/"
            aria-label={`${business.name} home`}
            className="inline-flex rounded outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
          >
            <Logo variant="light" />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-teal-100/80">
            Family-owned exterior cleaning delivering a knockout clean to homes
            and businesses across {business.region}.
          </p>
          <Link
            href={CTA_HREF}
            className="mt-4 inline-flex items-center gap-1.5 font-display text-[18px] tracking-[0.03em] text-brand-red transition-colors hover:text-paper"
          >
            Get an estimate →
          </Link>
        </div>

        {/* Service areas */}
        <FooterCol title="Service Areas">
          {serviceAreas.slice(0, 8).map((area) => (
            <li key={area}>
              <Link href="/service-areas" className="footer-link">
                {area}
              </Link>
            </li>
          ))}
        </FooterCol>

        {/* Services */}
        <FooterCol title="Services">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={s.href} className="footer-link">
                {s.title}
              </Link>
            </li>
          ))}
          <li>
            <Link href="#" className="footer-link">
              Blog
            </Link>
          </li>
          <li>
            <Link href="#" className="footer-link">
              Terms &amp; Privacy
            </Link>
          </li>
        </FooterCol>

        {/* Contact */}
        <div>
          <h3 className="mb-4 font-display text-[22px] tracking-[0.04em] text-paper">
            Contact
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="text-teal-100/80">
              Based in {business.basedIn}, {business.regionShort}
            </li>
            <li>
              <a
                href={business.phoneHref}
                className="footer-link inline-flex items-center gap-2"
              >
                <PhoneIcon className="h-4 w-4" />
                {business.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${business.email}`} className="footer-link">
                {business.email}
              </a>
            </li>
          </ul>

          <div className="mt-5 flex gap-3">
            <Social href={business.social.facebook} label="Facebook">
              <FacebookIcon className="h-5 w-5" />
            </Social>
            <Social href={business.social.instagram} label="Instagram">
              <InstagramIcon className="h-5 w-5" />
            </Social>
            <Social href={business.social.linkedin} label="LinkedIn">
              <LinkedInIcon className="h-5 w-5" />
            </Social>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-center justify-between gap-2 py-5 text-center text-xs text-teal-100/70 sm:flex-row sm:text-left">
          <p>
            © {year} {business.name}. All rights reserved.
          </p>
          <p>Web design by {business.webCredit}.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-4 font-display text-[22px] tracking-[0.04em] text-paper">
        {title}
      </h3>
      <ul className="space-y-2.5 text-sm">{children}</ul>
    </div>
  );
}

function Social({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-teal-100 transition-colors hover:bg-brand-red hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
    >
      {children}
    </a>
  );
}
