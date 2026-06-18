"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";

interface BeforeAfterSliderProps {
  beforeImg: string;
  afterImg: string;
  beforeAlt: string;
  afterAlt: string;
  caption?: string;
}

/**
 * Draggable image-comparison slider (the site's signature element).
 *
 * Two images are stacked; the BEFORE layer sits on top and is clipped with
 * `clip-path: inset(...)` so dragging the handle wipes between the dirty and
 * clean states. Operable by pointer, touch and keyboard (arrow keys), and
 * exposed as a slider to assistive tech.
 */
export default function BeforeAfterSlider({
  beforeImg,
  afterImg,
  beforeAlt,
  afterAlt,
  caption,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<number>(50); // divider position, 0–100 (%)
  const [dragging, setDragging] = useState<boolean>(false);

  /** Convert an absolute clientX into a clamped 0–100 percentage. */
  const setFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setDragging(true);
    setFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    setFromClientX(e.clientX);
  };

  const stopDragging = (e: React.PointerEvent) => {
    setDragging(false);
    const target = e.target as HTMLElement;
    if (target.hasPointerCapture?.(e.pointerId)) {
      target.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 4;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPos((p) => Math.max(0, p - step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPos((p) => Math.min(100, p + step));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPos(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setPos(100);
    }
  };

  return (
    <figure className="m-0">
      <div
        ref={containerRef}
        className="relative aspect-[4/3] w-full touch-none select-none overflow-hidden rounded-card shadow-[0_10px_40px_rgba(1,51,59,0.18)]"
        onPointerMove={handlePointerMove}
      >
        {/* AFTER (clean) — base layer, fills the frame */}
        <Image
          src={afterImg}
          alt={afterAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
        <span className="absolute bottom-3 right-3 rounded bg-teal-900/70 px-2 py-1 font-display text-[14px] tracking-[0.08em] text-paper">
          AFTER
        </span>

        {/* BEFORE (dirty) — clipped overlay revealed from the left */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <Image
            src={beforeImg}
            alt={beforeAlt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <span className="absolute bottom-3 left-3 rounded bg-teal-900/70 px-2 py-1 font-display text-[14px] tracking-[0.08em] text-paper">
            BEFORE
          </span>
        </div>

        {/* Divider + grab handle */}
        <div
          className="absolute inset-y-0 z-10 w-0.5 bg-paper"
          style={{ left: `${pos}%` }}
        >
          <button
            type="button"
            role="slider"
            aria-label="Drag to compare before and after"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            aria-valuetext={`Showing ${Math.round(pos)}% of the before image`}
            onPointerDown={handlePointerDown}
            onPointerUp={stopDragging}
            onPointerCancel={stopDragging}
            onKeyDown={handleKeyDown}
            className="absolute top-1/2 left-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-grab place-items-center rounded-full bg-brand-red text-paper shadow-lg outline-none transition-transform hover:scale-105 focus-visible:ring-4 focus-visible:ring-brand-red/40 active:cursor-grabbing"
          >
            <ChevronPair />
          </button>
        </div>
      </div>

      {caption && (
        <figcaption className="mt-3 text-center font-body text-[13px] uppercase tracking-[0.12em] text-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function ChevronPair() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 6l-4 6 4 6M15 6l4 6-4 6" />
    </svg>
  );
}
