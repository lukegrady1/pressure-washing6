import Image from "next/image";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import { business, CTA_HREF } from "@/lib/content";

/**
 * Brand story: warm family-owned narrative beside a team photo with a circular
 * "Family Owned • Operated • Values" radial badge accent.
 */
export default function FamilyStory() {
  return (
    <section id="about" className="section-y bg-white">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        {/* Photo + radial badge */}
        <Reveal className="order-last lg:order-first">
          <div className="relative mx-auto max-w-md">
            <div className="overflow-hidden rounded-card shadow-[0_14px_44px_rgba(1,51,59,0.16)]">
              <Image
                src="/images/family.svg"
                alt={`The family team behind ${business.name}`}
                width={700}
                height={560}
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="aspect-[5/4] w-full object-cover"
              />
            </div>
            <RadialBadge className="absolute -bottom-7 -right-4 h-32 w-32 md:-right-7 md:h-36 md:w-36" />
          </div>
        </Reveal>

        {/* Copy */}
        <Reveal delay={100}>
          <p className="eyebrow">Family owned</p>
          <h2 className="h2-super mt-4 text-teal-700">
            Champ Treatment,{" "}
            <span className="text-brand-red">Every Time.</span>
          </h2>
          <div className="mt-5 space-y-4 font-body text-lg leading-relaxed text-muted">
            <p>
              {business.name} started in a {business.basedIn}{" "}
              driveway with one washer, a pickup, and a simple rule: treat every
              customer&rsquo;s
              home like it&rsquo;s your grandmother&rsquo;s.
            </p>
            <p>
              Today the next generation runs the wands — same family, same
              standard. We train every tech ourselves, back our work in writing,
              and never cut a corner we wouldn&rsquo;t want cut on our own home.
            </p>
          </div>
          <div className="mt-8">
            <Button href={CTA_HREF} variant="ghost">
              Meet the team
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Circular "Family Owned • Family Operated • Family Values" radial stamp. */
function RadialBadge({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <circle cx="100" cy="100" r="98" fill="#e0533d" />
      <circle cx="100" cy="100" r="74" fill="none" stroke="#f4f4f4" strokeWidth="2" />
      <path id="badge-curve" d="M100,100 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0" fill="none" />
      <text fill="#f4f4f4" fontFamily="Arial Narrow, sans-serif" fontSize="17" letterSpacing="2">
        <textPath href="#badge-curve" startOffset="0%">
          FAMILY OWNED • FAMILY OPERATED • FAMILY VALUES •
        </textPath>
      </text>
      <text
        x="100"
        y="108"
        textAnchor="middle"
        fill="#f4f4f4"
        fontFamily="Arial Narrow, sans-serif"
        fontSize="34"
        fontWeight="700"
        letterSpacing="1"
      >
        EST.
      </text>
    </svg>
  );
}
