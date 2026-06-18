import Link from "next/link";
import Reveal from "@/components/Reveal";
import { serviceIcons } from "@/components/icons";
import { teaserTiles } from "@/lib/content";

/**
 * Three quick-jump tiles directly under the hero — a fast visual menu into the
 * main service categories.
 */
export default function ServicesTeaser() {
  return (
    <section className="bg-white">
      <div className="container-site relative z-10 -mt-12 grid gap-5 sm:grid-cols-3">
        {teaserTiles.map((tile, i) => {
          const Icon = serviceIcons[tile.icon];
          return (
            <Reveal key={tile.title} delay={i * 80}>
              <Link
                href={tile.href}
                className="group flex items-center gap-4 rounded-card bg-white p-5 shadow-[0_10px_30px_rgba(1,51,59,0.12)] outline-none transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_44px_rgba(1,51,59,0.18)] focus-visible:ring-2 focus-visible:ring-brand-red"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-teal-100/60 text-teal-700 transition-colors group-hover:bg-brand-red group-hover:text-paper">
                  <Icon className="h-7 w-7" />
                </span>
                <span className="font-display text-[24px] leading-none tracking-[0.02em] text-teal-700">
                  {tile.title}
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
