import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { CTA_HREF, PRIMARY_CTA } from "@/lib/content";

/**
 * Sticky "free estimate" pill pinned to the bottom on mobile only. Keeps the
 * primary conversion action one tap away as the user scrolls.
 */
export default function MobileEstimateButton() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 p-4 lg:hidden">
      <Link
        href={CTA_HREF}
        className="flex items-center justify-center gap-2 rounded-pill bg-brand-red px-6 py-3.5 font-display text-[20px] tracking-[0.03em] text-paper shadow-[0_8px_30px_rgba(224,83,61,0.45)] outline-none focus-visible:ring-2 focus-visible:ring-paper"
      >
        {PRIMARY_CTA}
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
