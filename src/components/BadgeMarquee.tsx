import { badges } from "@/lib/content";

/**
 * Auto-scrolling trust strip. The content is duplicated once and the track is
 * translated -50% so the loop is seamless (see `--animate-marquee` / keyframes
 * in globals.css). Pure CSS — pauses on hover, no client JS required.
 */
export default function BadgeMarquee() {
  // Render the list twice for a seamless wrap.
  const items = [...badges, ...badges];

  return (
    <section
      aria-label="Why customers choose us"
      className="overflow-hidden border-y border-teal-100 bg-teal-100/40 py-5"
    >
      <div className="group flex select-none">
        <ul
          className="flex shrink-0 animate-marquee items-center gap-10 pr-10 group-hover:[animation-play-state:paused] motion-reduce:animate-none"
          aria-hidden="false"
        >
          {items.map((badge, i) => (
            <li
              key={`${badge}-${i}`}
              className="flex items-center gap-10 whitespace-nowrap"
            >
              <span className="font-display text-[22px] tracking-[0.04em] text-teal-700">
                {badge}
              </span>
              <Diamond />
            </li>
          ))}
        </ul>
        {/* Second copy fills the gap during the wrap; hidden from a11y tree. */}
        <ul
          className="flex shrink-0 animate-marquee items-center gap-10 pr-10 group-hover:[animation-play-state:paused] motion-reduce:animate-none"
          aria-hidden="true"
        >
          {items.map((badge, i) => (
            <li
              key={`dup-${badge}-${i}`}
              className="flex items-center gap-10 whitespace-nowrap"
            >
              <span className="font-display text-[22px] tracking-[0.04em] text-teal-700">
                {badge}
              </span>
              <Diamond />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Diamond() {
  return (
    <span
      aria-hidden="true"
      className="inline-block h-2 w-2 rotate-45 rounded-[1px] bg-brand-red"
    />
  );
}
