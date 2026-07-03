"use client";

import { useAnimate } from "framer-motion";
import { useEffect, useState, forwardRef, useRef } from "react";
import { useScrollSpeedMultiplier } from "@/hooks/useScrollSpeedMultiplier";
import { useScrollLock } from "@/hooks/useScrollLock";
import { Section } from "@/app/page";
import { Logo } from "@/components/Logo";
import Link from "next/link";

interface HeroVideoProps {
  onIntroComplete: () => void;
  /** Cursor 3D tilt active. Disabled once scrolled to full-screen landing. */
  tiltEnabled?: boolean;
  /** Scroll transition finished — video fills screen. Blurs the video and
   *  reveals the landing overlay (logo + nav buttons). */
  settled?: boolean;
  /** Sections rendered as landing overlay buttons */
  sections?: Section[];
}

/**
 * Hero video block with intro reveal animation and rotating word loop.
 * Scroll is locked during the intro and speeds up with each scroll attempt.
 *
 * Accepts a forwarded ref for the outer `.video-outer` div (used by GSAP
 * scroll transition).
 */
export const HeroVideo = forwardRef<HTMLDivElement, HeroVideoProps>(
  function HeroVideo(
    { onIntroComplete, tiltEnabled = true, settled = false, sections = [] },
    ref,
  ) {
    const [scope, animate] = useAnimate();
    const [introComplete, setIntroComplete] = useState(false);

    const { lock, unlock } = useScrollLock();
    const speedRef = useScrollSpeedMultiplier(!introComplete);

    // ── Intro sequence ──────────────────────────────────────────────
    useEffect(() => {
      // Already seen this session (e.g. returning from a subpage) — jump
      // straight to the finished state, no scroll lock, no animation.
      if (sessionStorage.getItem("hero-intro-seen")) {
        animate(".video-outer", { clipPath: "inset(0 0% 0 0)" }, { duration: 0 });
        animate(".intro-text", { y: "-100%" }, { duration: 0 });
        cardRef.current?.parentElement?.style.setProperty("clip-path", "none");
        setIntroComplete(true);
        onIntroComplete();
        return;
      }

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

        // Remove clip-path so 3D tilt isn't clipped at edges
        cardRef.current?.parentElement?.style.setProperty("clip-path", "none");

        // Slow, smooth slide-up — clipped by the wrapper so it vanishes at
        // the top edge of the line. Runs while home animations load in.
        animate(
          ".intro-text",
          { y: "-100%" },
          { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
        );

        sessionStorage.setItem("hero-intro-seen", "1");
        unlock();
        setIntroComplete(true);
        onIntroComplete();
      };

      run();

      return () => {
        unlock();
      };
    }, [animate, lock, unlock, speedRef, onIntroComplete]);

    // ── Sync video playback rate to scroll speed ─────────────────────
    // While the intro is running, scrolling speeds up the animations via
    // speedRef; match the video's playbackRate so it finishes in step.
    const videoElRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
      const v = videoElRef.current;
      if (!v) return;

      if (introComplete) {
        v.playbackRate = 1;
        return;
      }

      let raf: number;
      const tick = () => {
        v.playbackRate = Math.min(Math.max(speedRef.current, 1), 5);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf);
    }, [introComplete, speedRef]);

    // ── 3D tilt card (tracks cursor globally) ────────────────────────
    const cardRef = useRef<HTMLDivElement>(null);
    const MAX_TILT = 25;

    useEffect(() => {
      if (!introComplete || !tiltEnabled) {
        // Reset the card flat when tilt is disabled (e.g. at full screen).
        const card = cardRef.current;
        if (card && !tiltEnabled) {
          card.style.transform = "rotateX(0deg) rotateY(0deg)";
          card.style.boxShadow = "0px 8px 30px rgba(0,0,0,0.08)";
        }
        return;
      }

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
    }, [introComplete, tiltEnabled]);

    return (
      <div
        ref={scope}
        className="flex-1 min-h-0 flex items-center justify-center w-full [container-type:size] relative z-20"
        style={{ perspective: "1200px" }}
      >
        <div
          ref={ref}
          className="video-outer relative shrink-0 grow-0 aspect-2/1 w-[min(100%,calc(100cqh*2))]"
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

              {/* Hero video (2:1) — autoplay, muted, infinite loop */}
              <video
                ref={videoElRef}
                className="absolute inset-0 w-full h-full object-cover rounded-2xl"
                style={{
                  filter: settled ? "blur(14px)" : "none",
                  transform: settled ? "scale(1.06)" : "none",
                  transition: "filter 0.7s ease, transform 0.7s ease",
                }}
                src="/intro_vid.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
              />

              {/* Scrim — keeps white text legible over any video frame */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/55 via-black/20 to-black/10 pointer-events-none" />

              <div
                className="absolute inset-0 flex items-center justify-center pointer-events-none text-white"
                style={{ textShadow: "0 2px 14px rgba(0,0,0,0.45)" }}
              >
                {/* Clip to the text's own bounds so the flip-away disappears
                    exactly at the top edge of the line, not the card top. */}
                <div className="overflow-hidden">
                  <div className="intro-text flex flex-col items-center gap-1">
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
                    <span
                      className="rotate-word block font-mono text-3xl md:text-4xl lg:text-5xl tracking-widest uppercase"
                      style={{ opacity: 0 }}
                    >
                      HAPPEN
                    </span>
                  </div>
                </div>
              </div>

              {/* Landing overlay — fades in once the scroll transition
                  settles at full screen. Logo + blurb left, nav buttons
                  right. */}
              <div
                className={`absolute inset-0 rounded-2xl flex items-center justify-between gap-8 px-[7%] bg-black/30 text-white transition-opacity duration-700 ${
                  settled ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              >
                <div className="flex flex-col gap-4">
                  <Logo className="w-16 h-16 md:w-20 md:h-20" />
                  <p className="max-w-xs font-mono text-sm md:text-base text-white/80">
                    I design and build playful, motion-driven things for the
                    web.
                  </p>
                </div>

                <div className="flex flex-col items-stretch gap-4">
                  {sections.map((section) => (
                    <Link
                      key={section.title}
                      href={section.href ?? "#"}
                      transitionTypes={["nav-up"]}
                      className="text-center font-mono text-sm uppercase tracking-widest border border-white/60 rounded-full px-10 py-3 bg-white/10 backdrop-blur-sm transition-colors duration-300 hover:bg-white hover:text-black"
                    >
                      {section.title}
                    </Link>
                  ))}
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
