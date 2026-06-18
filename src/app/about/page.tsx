import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FamilyStory from "@/components/FamilyStory";
import ChampValues from "@/components/ChampValues";
import BadgeMarquee from "@/components/BadgeMarquee";
import CtaBand from "@/components/CtaBand";
import { business } from "@/lib/content";

export const metadata: Metadata = {
  title: `About — ${business.name}`,
  description: `Meet the family behind ${business.name}: a ${business.regionShort} exterior cleaning company built on honest work, trained crews and a written guarantee.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Family owned"
        title="The Family Behind the"
        accent="Knockout."
        subtitle={`We're not a franchise or a faceless call center. We're a ${business.basedIn} family that shows up, does it right, and treats your home like our own.`}
        crumb="About"
      />

      <FamilyStory />
      <ChampValues />
      <BadgeMarquee />

      <CtaBand
        variant="final"
        eyebrow="Meet your local champs"
        heading="Ready to See the"
        accent="Difference?"
        subtext="Experience championship-level service for yourself. Your free written estimate is one click away."
      />
    </>
  );
}
