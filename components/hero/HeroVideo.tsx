"use client";

import { useAnimate } from "framer-motion";
import { useEffect, useState, forwardRef, useRef } from "react";
import { useScrollSpeedMultiplier } from "@/hooks/useScrollSpeedMultiplier";
import { useScrollLock } from "@/hooks/useScrollLock";

const ROTATE_WORDS = [
  "HAPPEN",
  "EYECATCHING",
  "COME ALIVE",
  "WORK",
  "INTERESTING",
  "FUN",
  "PREMIUM",
  "INTERACTIVE",
  "USEFUL",
  "ENGAGING",
  "INNOVATIVE",
  "EXCITING",
  "DYNAMIC",
  "IMMERSIVE",
  "CAPTIVATING",
  "CREATIVE",
  "INGENIOUS",
  "EXPERIMENTAL",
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
        // First Frame: 0.8s + 0.35s = 1.15s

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
        // Second Frame: 1.15s + 1.0s + 0.35s = 2.5s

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

        // Remove clip-path so 3D tilt isn't clipped at edges
        cardRef.current?.parentElement?.style.setProperty("clip-path", "none");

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

    // ── 3D tilt card (tracks cursor globally) ────────────────────────
    const cardRef = useRef<HTMLDivElement>(null);
    const MAX_TILT = 25;

    useEffect(() => {
      if (!introComplete) return;

      const onMouseMove = (e: MouseEvent) => {
        const card = cardRef.current;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;

        // Normalise offset: how far the cursor is from the card centre,
        // scaled by the card dimensions so ±0.5 at card edges.
        const offsetX = (e.clientX - cx) / rect.width;
        const offsetY = (e.clientY - cy) / rect.height;

        // Clamp so distant cursor doesn't over-rotate
        const clamp = (v: number, min: number, max: number) =>
          Math.min(Math.max(v, min), max);
        const nx = clamp(offsetX, -1, 1);
        const ny = clamp(offsetY, -1, 1);

        const ry = nx * MAX_TILT;
        const rx = -ny * MAX_TILT;

        const shadowX = ry * 1.5;
        const shadowY = -rx * 1.5;
        const shadowBlur = 20 + Math.abs(nx * 30) + Math.abs(ny * 30);

        card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
        card.style.boxShadow = `${shadowX}px ${shadowY}px ${shadowBlur}px rgba(0,0,0,0.18)`;
      };

      window.addEventListener("mousemove", onMouseMove);
      return () => window.removeEventListener("mousemove", onMouseMove);
    }, [introComplete]);

    return (
      <div
        ref={scope}
        className="flex-1 min-h-0 flex items-center justify-center w-full [container-type:size] relative z-20"
        style={{ perspective: "1200px" }}
      >
        <div
          ref={ref}
          className="video-outer relative aspect-2/1 w-[min(100%,calc(100cqh*2))]"
          style={{ clipPath: "inset(0 100% 0 0)" }}
        >
          <div
            ref={cardRef}
            className="card-tilt relative w-full h-full rounded-2xl"
            style={{
              transformStyle: "preserve-3d",
              transition: "transform 0.15s ease-out, box-shadow 0.15s ease-out",
              boxShadow: "0px 8px 30px rgba(0,0,0,0.08)",
              willChange: "transform",
            }}
          >
            {/* Front face */}
            <div
              className="relative w-full h-full rounded-2xl"
              style={{ backfaceVisibility: "hidden" }}
            >
              <div
                className="video-bg absolute inset-0 rounded-2xl"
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

            {/* Back face */}
            <div
              className="absolute inset-0 rounded-2xl"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
                backgroundColor: "var(--foreground)",
              }}
            />
          </div>
        </div>
      </div>
    );
  },
);
