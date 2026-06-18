"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import { faqs } from "@/lib/content";

/**
 * Accessible FAQ accordion. Each item is a real <button> toggling its panel;
 * one open at a time. The chevron rotates and the panel animates open via a
 * grid-rows trick (no fixed heights).
 */
export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section-y bg-white">
      <div className="container-site">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">Good to know</p>
            <h2 className="h2-super mt-4 text-teal-700">
              Frequently Asked{" "}
              <span className="text-brand-red">Questions</span>
            </h2>
          </div>
        </Reveal>

        <ul className="mx-auto mt-12 max-w-3xl divide-y divide-teal-100">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
                >
                  <span className="font-display text-[22px] leading-tight tracking-[0.01em] text-teal-700">
                    {item.q}
                  </span>
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-teal-100 text-brand-red transition-transform duration-200 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.2}
                      strokeLinecap="round"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pr-12 font-body text-[16px] leading-relaxed text-muted">
                      {item.a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
