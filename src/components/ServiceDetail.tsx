import Image from "next/image";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import { CheckIcon } from "@/components/icons";
import { CTA_HREF, type Service } from "@/lib/content";

interface ServiceDetailProps {
  service: Service;
  /** Flip the image to the other side for an alternating zig-zag layout. */
  reverse?: boolean;
}

/**
 * One full-width service section for the Services page: image on one side,
 * description + "what's included" checklist on the other. Anchored by the
 * service slug so the nav dropdown can deep-link (e.g. /services#paver-sealing).
 */
export default function ServiceDetail({ service, reverse }: ServiceDetailProps) {
  return (
    <section
      id={service.slug}
      className="scroll-mt-28 border-b border-teal-100 py-[clamp(48px,7vw,80px)] last:border-b-0"
    >
      <div className="container-site grid items-center gap-10 lg:grid-cols-2">
        {/* Image */}
        <Reveal className={reverse ? "lg:order-last" : ""}>
          <div className="overflow-hidden rounded-card shadow-[0_12px_40px_rgba(1,51,59,0.14)]">
            <Image
              src={service.img}
              alt={service.alt}
              width={600}
              height={400}
              sizes="(max-width: 1024px) 92vw, 46vw"
              className="aspect-[3/2] w-full object-cover"
            />
          </div>
        </Reveal>

        {/* Copy */}
        <Reveal delay={100}>
          <h2 className="h3-card text-teal-700 sm:text-[clamp(28px,4vw,40px)]">
            {service.title}
          </h2>
          <p className="mt-4 font-body text-lg leading-relaxed text-muted">
            {service.detail ?? service.blurb}
          </p>

          {service.points && (
            <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {service.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                  <span className="font-body text-[15px] text-teal-700">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8">
            <Button href={CTA_HREF} variant="primary">
              Get a free estimate
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
