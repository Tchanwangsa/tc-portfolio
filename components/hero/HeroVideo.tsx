"use client";

import { useAnimate } from "framer-motion";
import { useEffect, useState, forwardRef } from "react";
import { useScrollSpeedMultiplier } from "@/hooks/useScrollSpeedMultiplier";
import { useScrollLock } from "@/hooks/useScrollLock";

const ROTATE_WORDS = [
  "HAPPEN",
  "EYECATCHING",
  "COME ALIVE",
  "WORK",
  "INTERESTING",
  "FUN",
  "INTERACTIVE",
  "EXPERIMENTAL",
  "USEFUL",
  "ENGAGING",
  "INNOVATIVE",
  "CREATIVE",
  "EXCITING",
  "DYNAMIC",
  "IMMERSIVE",
  "CAPTIVATING",
];

interface HeroVideoProps {
  onIntroComplete: () => void;
}

/**
 * Hero video block with intro reveal animation and rotating word loop.
 * Scroll is locked during the intro and speeds up with each scroll attempt.
 *
 * Accepts a forwarded ref for the outer `.video-outer` div (used by GSAP
 * scroll transition).
 */
export const HeroVideo = forwardRef<HTMLDivElement, HeroVideoProps>(
  function HeroVideo({ onIntroComplete }, ref) {
    const [scope, animate] = useAnimate();
    const [introComplete, setIntroComplete] = useState(false);
    const [currentWord, setCurrentWord] = useState(ROTATE_WORDS[0]);

    const { lock, unlock } = useScrollLock();
    const speedRef = useScrollSpeedMultiplier(!introComplete);

    // ── Intro sequence ──────────────────────────────────────────────
    useEffect(() => {
      lock();

      const wait = (ms: number) =>
        new Promise<void>((r) => {
          const start = performance.now();
          const check = () => {
            if (performance.now() - start >= ms / speedRef.current) return r();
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

        animate(
          ".video-bg",
          { backgroundColor: "#93c5fd" },
          { duration: dur(1.0) },
        );
        await wait(1000);

        await animate(
          ".intro-2",
          { y: ["30px", "0px"], opacity: [0, 1] },
          { duration: dur(0.35), ease: "easeOut" },
        );

        animate(
          ".video-bg",
          { backgroundColor: "#f9a8d4" },
          { duration: dur(1.0) },
        );
        await wait(1000);

        await animate(
          ".rotate-word",
          { y: ["20px", "0px"], opacity: [0, 1] },
          { duration: dur(0.35), ease: "easeOut" },
        );

        await wait(600);

        animate(
          ".video-bg",
          { backgroundColor: "#fcd34d" },
          { duration: dur(0.4) },
        );

        unlock();
        setIntroComplete(true);
        onIntroComplete();
      };

      run();

      return () => {
        unlock();
      };
    }, [animate, lock, unlock, speedRef, onIntroComplete]);

    // ── Rotating word loop ──────────────────────────────────────────
    useEffect(() => {
      if (!introComplete) return;
      let cancelled = false;
      let index = 0;

      const cycle = async () => {
        while (!cancelled) {
          await new Promise<void>((r) => setTimeout(r, 2000));
          if (cancelled) break;

          index = (index + 1) % ROTATE_WORDS.length;

          await animate(
            ".rotate-word",
            { y: "-110%" },
            { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
          );
          if (cancelled) break;

          setCurrentWord(ROTATE_WORDS[index]);

          await animate(
            ".rotate-word",
            { y: ["110%", "0%"] },
            { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
          );
        }
      };

      cycle();
      return () => {
        cancelled = true;
      };
    }, [introComplete, animate]);

    return (
      <div
        ref={scope}
        className="flex-1 min-h-0 flex items-center justify-center w-full [container-type:size]"
      >
        <div
          ref={ref}
          className="video-outer relative z-10 aspect-2/1 w-[min(100%,calc(100cqh*2))] rounded-2xl overflow-hidden"
          style={{ clipPath: "inset(0 100% 0 0)" }}
        >
          <div
            className="video-bg w-full h-full"
            style={{ backgroundColor: "#fcd34d" }}
          />

          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 pointer-events-none text-background">
            <div className="flex gap-3">
              <span
                className="intro-1 text-4xl md:text-5xl lg:text-6xl font-bold uppercase"
                style={{ opacity: 0 }}
              >
                I LIKE
              </span>
              <span
                className="intro-2 text-4xl md:text-5xl lg:text-6xl font-bold uppercase"
                style={{ opacity: 0 }}
              >
                MAKING THINGS
              </span>
            </div>
            <div className="overflow-hidden">
              <span
                className="rotate-word block font-mono text-3xl md:text-4xl lg:text-5xl tracking-widest uppercase"
                style={{ opacity: 0 }}
              >
                {currentWord}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  },
);
