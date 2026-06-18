import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";

interface ServiceCardProps {
  title: string;
  blurb: string;
  href: string;
  img: string;
  alt: string;
}

/**
 * Image-topped card. On desktop the blurb is hidden and revealed on hover as
 * the card lifts; below `md` the blurb is always visible so mobile users never
 * miss the description.
 */
export default function ServiceCard({
  title,
  blurb,
  href,
  img,
  alt,
}: ServiceCardProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-card bg-white shadow-[0_6px_24px_rgba(1,51,59,0.08)] outline-none transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[0_14px_40px_rgba(1,51,59,0.16)] focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
    >
      <div className="relative overflow-hidden">
        <Image
          src={img}
          alt={alt}
          width={600}
          height={400}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="h3-card text-teal-700">{title}</h3>

        {/* Reveal-on-hover at md+, always-visible below md. */}
        <div className="grid grid-rows-[1fr] transition-all duration-300 md:grid-rows-[0fr] md:opacity-0 md:group-hover:grid-rows-[1fr] md:group-hover:opacity-100">
          <p className="mt-2 overflow-hidden text-[15px] leading-relaxed text-muted">
            {blurb}
          </p>
        </div>

        <span className="mt-4 inline-flex items-center gap-1.5 font-body text-[13px] font-semibold uppercase tracking-[0.1em] text-brand-red">
          Learn more
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
