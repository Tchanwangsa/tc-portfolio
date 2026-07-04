"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const DEFAULT_TYPES = ["nav-down"];

/**
 * Pull-up-to-exit gesture: while the page is scrolled to the very top,
 * continuing to scroll up charges a progress bar hugging the top edge of the
 * screen (filling outward from the center). Fully charged, it navigates to
 * `href` with the given sheet transition. Scrolling back down, wheeling
 * away from the top, or pausing for a moment drains the charge.
 *
 * `threshold` is the sensitivity knob: total upward wheel/touch distance in
 * pixels needed for a full charge — lower = touchier, higher = more deliberate.
 */
export function PullUpToExit({
  href,
  threshold = 600,
  transitionTypes = DEFAULT_TYPES,
}: {
  href: string;
  threshold?: number;
  transitionTypes?: string[];
}) {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);
  const fired = useRef(false);
  const idleTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const set = (value: number) => {
      progressRef.current = value;
      setProgress(value);
    };

    const drain = () => {
      window.clearTimeout(idleTimer.current);
      if (progressRef.current > 0) set(0);
    };

    const charge = (delta: number) => {
      if (fired.current) return;
      const next = Math.min(1, progressRef.current + delta / threshold);
      set(next);
      window.clearTimeout(idleTimer.current);
      if (next >= 1) {
        fired.current = true;
        router.push(href, { scroll: false, transitionTypes });
        return;
      }
      // Pausing mid-pull drains the charge
      idleTimer.current = window.setTimeout(() => set(0), 500);
    };

    const onWheel = (e: WheelEvent) => {
      if (window.scrollY > 0 || e.deltaY > 0) return drain();
      if (e.deltaY < 0) charge(-e.deltaY);
    };

    // Touch: at the top, dragging the finger downward is the "scroll up"
    // (overscroll) gesture — charge by the drag distance.
    let lastTouchY: number | null = null;
    const onTouchStart = (e: TouchEvent) => {
      lastTouchY = e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (lastTouchY === null) return;
      const dy = e.touches[0].clientY - lastTouchY;
      lastTouchY = e.touches[0].clientY;
      if (window.scrollY <= 0 && dy > 0) charge(dy);
      else if (dy < 0) drain();
    };
    const onTouchEnd = () => {
      lastTouchY = null;
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.clearTimeout(idleTimer.current);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [router, href, threshold, transitionTypes]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div
        className="h-1 origin-center bg-white transition-[transform,opacity] duration-200 ease-out"
        style={{ transform: `scaleX(${progress})`, opacity: progress > 0 ? 1 : 0 }}
      />
    </div>
  );
}
