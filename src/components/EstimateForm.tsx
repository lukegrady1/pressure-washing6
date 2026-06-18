"use client";

import { useState, type FormEvent } from "react";
import { services } from "@/lib/content";
import { ArrowRight, CheckIcon } from "@/components/icons";

/**
 * Estimate request form. This template has no backend wired up, so on submit it
 * validates natively and shows an inline success state. Swap `handleSubmit` for
 * a real POST (or a form service like Formspree) when going live.
 */
export default function EstimateForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: POST form data to your backend / form service here.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center rounded-card border border-teal-100 bg-paper p-10 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-red text-paper">
          <CheckIcon className="h-8 w-8" />
        </span>
        <h3 className="h3-card mt-5 text-teal-700">You&rsquo;re in the ring!</h3>
        <p className="mt-2 max-w-sm font-body text-muted">
          Thanks for reaching out. A member of our family will get back to you
          with your free written estimate within one business day.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-card border border-teal-100 bg-paper p-6 shadow-[0_8px_30px_rgba(1,51,59,0.08)] sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name">
          <input id="name" name="name" type="text" required className="form-input" autoComplete="name" />
        </Field>
        <Field label="Phone" htmlFor="phone">
          <input id="phone" name="phone" type="tel" required className="form-input" autoComplete="tel" />
        </Field>
        <Field label="Email" htmlFor="email" className="sm:col-span-2">
          <input id="email" name="email" type="email" required className="form-input" autoComplete="email" />
        </Field>
        <Field label="Service address" htmlFor="address" className="sm:col-span-2">
          <input id="address" name="address" type="text" className="form-input" autoComplete="street-address" />
        </Field>
        <Field label="Service needed" htmlFor="service" className="sm:col-span-2">
          <select id="service" name="service" className="form-input" defaultValue="">
            <option value="" disabled>
              Choose a service…
            </option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
            <option value="other">Something else</option>
          </select>
        </Field>
        <Field label="Tell us about the job" htmlFor="message" className="sm:col-span-2">
          <textarea id="message" name="message" rows={4} className="form-input resize-y" />
        </Field>
      </div>

      <button
        type="submit"
        className="group mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-pill bg-brand-red px-6 py-3.5 font-display text-[18px] tracking-[0.03em] text-paper transition-[transform,background-color] duration-150 hover:-translate-y-0.5 hover:bg-brand-red2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2 sm:w-auto"
      >
        Request my free estimate
        <span className="grid h-6 w-6 place-items-center rounded-full bg-paper/20 transition-transform group-hover:translate-x-0.5">
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </button>
      <p className="mt-3 font-body text-[13px] text-muted">
        No obligation. We&rsquo;ll never share your details.
      </p>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  className = "",
  children,
}: {
  label: string;
  htmlFor: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label
        htmlFor={htmlFor}
        className="font-body text-[13px] font-semibold uppercase tracking-[0.08em] text-teal-700"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
