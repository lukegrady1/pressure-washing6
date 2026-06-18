import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import { business } from "@/lib/content";

export const metadata: Metadata = {
  title: `FAQs — ${business.name}`,
  description: `Answers to common questions about pressure washing, soft washing, pricing, scheduling and our written guarantee at ${business.name}.`,
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Good to know"
        title="Questions?"
        accent="Answered."
        subtitle="Everything you might want to know before booking — from how we protect your plants to how you pay."
        crumb="FAQs"
      />

      <Faq />

      <CtaBand
        variant="final"
        eyebrow="Still curious?"
        heading="We're Happy to"
        accent="Help."
        subtext={`Give us a call at ${business.phoneDisplay} or request a free estimate and we'll answer everything in person.`}
      />
    </>
  );
}
