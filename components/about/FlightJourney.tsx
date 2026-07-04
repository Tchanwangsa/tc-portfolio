"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { Logo } from "@/components/Logo";
import { flagReturnToLanding } from "@/lib/navState";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

/**
 * Scroll-driven flight journey — foreground-dark canvas, dotted white
 * flight path that scrolls with the page. A cutout-style plane flies the
 * path as you scroll; crossing each node reveals its city label + story.
 */

const MILESTONES = [
  {
    at: 0.3,
    code: "BKK, TH",
    heading: "ROOTS IN BANGKOK",
    body: "Born and raised in Bangkok — where a family computer and too much free time sparked an obsession with making things on a screen.",
    // text block position (percent of section height) + side
    top: "26%",
    side: "right" as const,
  },
  {
    at: 0.62,
    code: "AKL, NZ",
    heading: "DETOUR THROUGH AUCKLAND",
    body: "A move across the world. New school, new culture, and the first real lines of code — small projects that made the big move feel like home.",
    top: "54%",
    side: "left" as const,
  },
  {
    at: 0.9,
    code: "MEL, AU",
    heading: "LANDED IN MELBOURNE",
    body: "Final-year Computer Science at the University of Melbourne — building full-stack products with Next.js and chasing everything AI.",
    top: "78%",
    side: "right" as const,
  },
];

// Flight path — enters top-right (clear of the intro text), curls down
// into a left loop (text right), swings across to the right (text left),
// then a final left curl at the bottom (text right).
const FLIGHT_PATH =
  "M 1500 200 " +
  "C 1150 120, 950 160, 820 320 " +
  "C 650 520, 380 560, 300 760 " +
  "C 230 940, 420 1080, 640 1120 " +
  "C 900 1170, 1130 1220, 1180 1420 " +
  "C 1230 1620, 1080 1760, 850 1800 " +
  "C 620 1840, 420 1900, 380 2080 " +
  "C 350 2230, 520 2320, 780 2340";

export function FlightJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<SVGGElement>(null);
  const lastIdx = useRef(-1);
  const [active, setActive] = useState(-1); // nothing revealed until crossed
  const [points, setPoints] = useState<{ x: number; y: number }[]>([]);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;

    // Node dots sit exactly on the path at each milestone's progress
    const total = path.getTotalLength();
    setPoints(MILESTONES.map((m) => path.getPointAtLength(m.at * total)));

    const ctx = gsap.context(() => {
      gsap.to(planeRef.current, {
        motionPath: {
          path: FLIGHT_PATH,
          align: pathRef.current!,
          alignOrigin: [0.5, 0.5],
          autoRotate: true,
        },
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          onUpdate: (self) => {
            let idx = -1;
            MILESTONES.forEach((m, i) => {
              if (self.progress >= m.at) idx = i;
            });
            if (idx !== lastIdx.current) {
              lastIdx.current = idx;
              setActive(idx);
            }
          },
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full bg-foreground">
      {/* Header — logo home link + back home */}
      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-6 py-5">
        <Link
          href="/"
          scroll={false}
          transitionTypes={["nav-down"]}
          onNavigate={flagReturnToLanding}
          aria-label="Back to home"
        >
          <Logo bare className="w-10 h-10" />
        </Link>
        <Link
          href="/"
          scroll={false}
          transitionTypes={["nav-down"]}
          onNavigate={flagReturnToLanding}
          className="font-mono text-sm uppercase tracking-widest text-white/50 hover:text-white transition-colors"
        >
          [ Back home ]
        </Link>
      </div>

      {/* Flight canvas — scrolls with the page, plane scrubs along it */}
      <svg
        className="block w-full h-auto"
        viewBox="0 0 1440 2400"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Dotted flight path */}
        <path
          ref={pathRef}
          d={FLIGHT_PATH}
          fill="none"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="2 24"
          opacity="0.7"
        />

        {/* City nodes + labels — hidden until the plane crosses them */}
        {points.map((pt, i) => (
          <g key={MILESTONES[i].code} transform={`translate(${pt.x}, ${pt.y})`}>
            <circle
              r="9"
              fill={active >= i ? "white" : "var(--foreground)"}
              stroke="white"
              strokeWidth="3"
              className="transition-all duration-500"
            />
            <text
              x="26"
              y="-18"
              fill="white"
              fontSize="28"
              fontWeight="800"
              className={`font-sans uppercase tracking-wide transition-opacity duration-700 ${
                active >= i ? "opacity-100" : "opacity-0"
              }`}
            >
              {MILESTONES[i].code}
            </text>
          </g>
        ))}

        {/* Plane — cutout sticker: white halo, bg-matched body, white details */}
        <g ref={planeRef}>
          <g transform="scale(0.9)">
            {/* Halo pass — fat white stroke behind everything */}
            <g stroke="white" strokeWidth="14" strokeLinejoin="round" fill="white">
              <PlaneSilhouette />
            </g>
            {/* Body pass — bg-matched fill, crisp white outline */}
            <g
              stroke="white"
              strokeWidth="2.5"
              fill="var(--foreground)"
              strokeLinejoin="round"
            >
              <PlaneSilhouette />
            </g>
            {/* Detail lines */}
            <g stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round">
              <path d="M44 -3 C50 -2, 50 2, 44 3" />
              <path d="M30 0 L-30 0" strokeDasharray="2 6" />
              <path d="M4 -8 L-24 -56" />
              <path d="M4 8 L-24 56" />
              <path d="M-42 -5 L-56 -22" />
              <path d="M-42 5 L-56 22" />
            </g>
          </g>
        </g>
      </svg>

      {/* Intro — always visible, top of the journey */}
      <div className="absolute top-[3%] left-[7%] max-w-xl flex flex-col gap-4">
        <h1 className="font-sans text-5xl md:text-7xl font-black uppercase leading-[0.95] text-white">
          My journey
        </h1>
        <p className="font-sans text-lg md:text-xl text-white/60 max-w-md leading-relaxed">
          Three cities, one journey — keep scrolling to fly through it.
        </p>
      </div>

      {/* Milestone stories — fade in as each node is crossed */}
      {MILESTONES.map((m, i) => (
        <div
          key={m.code}
          style={{ top: m.top }}
          className={`absolute ${
            m.side === "right" ? "right-[7%] text-right items-end" : "left-[7%]"
          } max-w-xl flex flex-col gap-4 transition-all duration-700 ease-out ${
            active >= i ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="font-mono text-sm tracking-[0.3em] text-white/50 uppercase">
            {String(i + 1).padStart(2, "0")} / 03 — {m.code}
          </span>
          <h2 className="font-sans text-4xl md:text-6xl font-black uppercase leading-[0.95] text-white">
            {m.heading}
          </h2>
          <p className="font-sans text-lg md:text-xl text-white/60 max-w-md leading-relaxed">
            {m.body}
          </p>
        </div>
      ))}
    </section>
  );
}

/** Top-down airliner pointing right (+x) so autoRotate follows the path. */
function PlaneSilhouette() {
  return (
    <>
      {/* Fuselage */}
      <path d="M58 0 C58 -4.5 50 -7 36 -7 L-36 -7 C-46 -7 -52 -4 -52 0 C-52 4 -46 7 -36 7 L36 7 C50 7 58 4.5 58 0 Z" />
      {/* Wings — swept back */}
      <path d="M14 -6 L-20 -66 L-34 -60 L-14 -6 Z" />
      <path d="M14 6 L-20 66 L-34 60 L-14 6 Z" />
      {/* Tailplane */}
      <path d="M-38 -4 L-58 -28 L-66 -24 L-46 -4 Z" />
      <path d="M-38 4 L-58 28 L-66 24 L-46 4 Z" />
    </>
  );
}
