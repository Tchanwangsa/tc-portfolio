"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface VideoTransitionOptions {
  /** Element whose bottom edge drives the scroll trigger */
  trigger: React.RefObject<HTMLElement | null>;
  /** ScrollTrigger end position (default: "bottom 20%") */
  end?: string;
  /**
   * Fires when the transition settles at the landing (full screen) — `true`
   * once scroll passes `end`, `false` when scrolled back up before it.
   */
  onSettledChange?: (settled: boolean) => void;
}

/**
 * Morphs a source element's real box (width/height) and translates it to
 * exactly overlay a target landing element as the user scrolls. Because the
 * box dimensions change (rather than a uniform transform scale), an inner
 * `object-cover` video re-crops each frame — the card fits the landing box
 * exactly regardless of the viewport aspect ratio, with no distortion.
 * Rounded corners flatten to 0 over the same scroll range.
 *
 * Returns refs to attach to the video and landing elements.
 */
export function useVideoTransition(
  active: boolean,
  { trigger, end = "bottom 20%", onSettledChange }: VideoTransitionOptions,
) {
  const videoRef = useRef<HTMLDivElement>(null);
  const landingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active) return;

    const videoEl = videoRef.current;
    const landingEl = landingRef.current;
    const triggerEl = trigger.current;
    if (!videoEl || !landingEl || !triggerEl) return;

    const roundedEls = Array.from(
      videoEl.querySelectorAll<HTMLElement>(".rounded-2xl"),
    );

    let tl: gsap.core.Timeline;

    const build = () => {
      // Kill previous timeline if rebuilding after resize
      if (tl) {
        tl.scrollTrigger?.kill();
        tl.kill();
        gsap.set(videoEl, { clearProps: "width,height,x,y" });
        gsap.set(roundedEls, { clearProps: "borderRadius" });
      }

      const videoRect = videoEl.getBoundingClientRect();
      const landingRect = landingEl.getBoundingClientRect();

      // The card stays flex-centered while its box grows, so its layout
      // centre is stable; x/y only needs to cover the centre-to-centre delta.
      const deltaX =
        landingRect.left +
        landingRect.width / 2 -
        (videoRect.left + videoRect.width / 2);
      const deltaY =
        landingRect.top +
        landingRect.height / 2 -
        (videoRect.top + videoRect.height / 2);

      tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerEl,
          start: "bottom bottom",
          end,
          scrub: 0.4,
          onLeave: () => onSettledChange?.(true),
          onEnterBack: () => onSettledChange?.(false),
          // Sync settled state when the trigger initializes/rebuilds while
          // already past the end (e.g. returning from a subpage scrolled to
          // the landing)
          onRefresh: (self) => onSettledChange?.(self.progress >= 1),
        },
      });

      tl.fromTo(
        videoEl,
        { width: videoRect.width, height: videoRect.height, x: 0, y: 0 },
        {
          width: landingRect.width,
          height: landingRect.height,
          x: deltaX,
          y: deltaY,
          ease: "none",
        },
        0,
      ).to(roundedEls, { borderRadius: 0, ease: "none" }, 0);

      // The ScrollTrigger computes its progress when the (still empty)
      // timeline is created, before the tweens above are added — so a
      // rebuild while scrolled past the start would leave the card stuck at
      // its from-state until the next scroll event. Sync the timeline to the
      // current scroll position explicitly.
      tl.scrollTrigger?.refresh();
      tl.progress(tl.scrollTrigger?.progress ?? 0);
    };

    build();

    const onResize = () => {
      // Debounce rebuild to avoid thrashing during drag-resize
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(build, 150);
    };

    let resizeTimer: number;
    window.addEventListener("resize", onResize);

    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      tl?.scrollTrigger?.kill();
      tl?.kill();
      gsap.set(videoEl, { clearProps: "width,height,x,y" });
      gsap.set(roundedEls, { clearProps: "borderRadius" });
    };
  }, [active, trigger, end, onSettledChange]);

  return { videoRef, landingRef };
}
