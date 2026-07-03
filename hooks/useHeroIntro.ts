"use client";

import { useAnimate } from "framer-motion";
import { useEffect, useState } from "react";
import { useScrollLock } from "@/hooks/useScrollLock";
import { useScrollSpeedMultiplier } from "@/hooks/useScrollSpeedMultiplier";
import { hasSeenIntro, markIntroSeen } from "@/lib/navState";

/**
 * Applies the intro's finished state synchronously with plain style writes.
 * Must NOT go through framer-motion: even a duration-0 `animate()` applies on
 * the next frame, which used to race the direct `clip-path: none` write and
 * leave a stale `inset(...)` behind — clipping the tilted 3D card to an
 * axis-aligned rectangle (the grey box artifact on intro skip).
 */
function applyFinishedState(root: HTMLElement | null) {
  if (!root) return;
  root
    .querySelector<HTMLElement>(".video-outer")
    ?.style.setProperty("clip-path", "none");
  root
    .querySelector<HTMLElement>(".intro-text")
    ?.style.setProperty("transform", "translateY(-100%)");
}

/**
 * Runs the hero intro reveal sequence (or skips straight to the finished
 * state when already seen this JS session). Scroll is locked while the intro
 * plays and every scroll attempt speeds the sequence up via `speedRef`.
 *
 * Returns the framer scope to attach to the hero root, whether the intro has
 * finished, and the live scroll-speed multiplier ref.
 */
export function useHeroIntro(onIntroComplete: () => void) {
  const [scope, animate] = useAnimate();
  // Already seen this JS session (returning from a subpage) — start in the
  // finished state instead of transitioning to it.
  const [introComplete, setIntroComplete] = useState(hasSeenIntro);

  const { lock, unlock } = useScrollLock();
  const speedRef = useScrollSpeedMultiplier(!introComplete);

  useEffect(() => {
    if (hasSeenIntro()) {
      applyFinishedState(scope.current);
      onIntroComplete();
      return;
    }

    lock();

    // rAF-based wait so an increased speedRef shortens pauses mid-flight
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        const start = performance.now();
        const check = () => {
          if (performance.now() - start >= ms / speedRef.current) {
            return resolve();
          }
          requestAnimationFrame(check);
        };
        requestAnimationFrame(check);
      });

    const dur = (base: number) => base / speedRef.current;

    const run = async () => {
      await animate(
        ".video-outer",
        { clipPath: ["inset(0 100% 0 0)", "inset(0 0% 0 0)"] },
        { duration: dur(0.8), ease: [0.33, 1, 0.68, 1] },
      );

      await animate(
        ".intro-1",
        { y: ["30px", "0px"], opacity: [0, 1] },
        { duration: dur(0.35), ease: "easeOut" },
      );
      // First Frame: 0.8s + 0.35s = 1.15s

      animate(".video-bg", { backgroundColor: "#93c5fd" }, { duration: 0 });
      await wait(1000);

      await animate(
        ".intro-2",
        { y: ["30px", "0px"], opacity: [0, 1] },
        { duration: dur(0.35), ease: "easeOut" },
      );
      // Second Frame: 1.15s + 1.0s + 0.35s = 2.5s

      animate(".video-bg", { backgroundColor: "#f9a8d4" }, { duration: 0 });
      await wait(1000);

      await animate(
        ".rotate-word",
        { y: ["20px", "0px"], opacity: [0, 1] },
        { duration: dur(0.35), ease: "easeOut" },
      );

      await wait(600);

      animate(".video-bg", { backgroundColor: "#fcd34d" }, { duration: 0 });

      // Remove clip-path so the 3D tilt isn't clipped at the card edges.
      // Safe to write directly here — the clip-path animation above has
      // already completed.
      (scope.current as HTMLElement | null)
        ?.querySelector<HTMLElement>(".video-outer")
        ?.style.setProperty("clip-path", "none");

      // Slow, smooth slide-up — clipped by the wrapper so it vanishes at
      // the top edge of the line. Runs while home animations load in.
      animate(
        ".intro-text",
        { y: "-100%" },
        { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
      );

      markIntroSeen();
      unlock();
      setIntroComplete(true);
      onIntroComplete();
    };

    run();

    return () => {
      unlock();
    };
  }, [scope, animate, lock, unlock, speedRef, onIntroComplete]);

  return { scope, introComplete, speedRef };
}
