import Hero from "@/components/Hero";
import ServicesTeaser from "@/components/ServicesTeaser";
import BadgeMarquee from "@/components/BadgeMarquee";
import ServicesGrid from "@/components/ServicesGrid";
import CtaBand from "@/components/CtaBand";
import Results from "@/components/Results";
import Reviews from "@/components/Reviews";
import FamilyStory from "@/components/FamilyStory";
import ChampValues from "@/components/ChampValues";
import Process from "@/components/Process";
import ServiceArea from "@/components/ServiceArea";
import { business } from "@/lib/content";

/**
 * Homepage — composed top-to-bottom from one component per section. All copy
 * lives in lib/content.ts, so this file stays a clean table of contents.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <ServicesTeaser />
      <BadgeMarquee />
      <ServicesGrid />

      {/* Mid-page nudge */}
      <CtaBand
        heading="Ready for a knockout clean?"
        subtext="Call or text for a fast, written quote — most estimates back same day."
      />

      <Results />
      <Reviews limit={3} />
      <FamilyStory />
      <ChampValues />
      <Process />
      <ServiceArea />

      {/* Final closer */}
      <CtaBand
        id="estimate"
        variant="final"
        eyebrow="Stop settling for average"
        heading={`${business.regionShort} Has a`}
        accent="Champion Exterior Cleaner."
        subtext="One free estimate is all it takes to see the difference. No pressure — just results you can stand behind."
      />
    </>
  );
}
