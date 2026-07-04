"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { FLIGHT_PATH, MILESTONES, OUTRO_AT } from "./flightData";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

export interface FlightState {
  sectionRef: React.RefObject<HTMLElement | null>;
  pathRef: React.RefObject<SVGPathElement | null>;
  planeRef: React.RefObject<SVGGElement | null>;
  /** Node dot coordinates, resolved from the path once it mounts. */
  points: { x: number; y: number }[];
  /** Highest milestone index crossed; MILESTONES.length once the outro shows. */
  active: number;
  /** True once scroll reaches the very end (scroll-to-top reveal). */
  atEnd: boolean;
}

/**
 * Drives the flight journey: scrubs the plane along the path on scroll and
 * tracks which milestone (or the outro) has been crossed. Owns all imperative
 * gsap/ScrollTrigger wiring so the rendering components stay declarative.
 */
export function useFlightJourney(): FlightState {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<SVGGElement>(null);
  const lastIdx = useRef(-1);
  const [active, setActive] = useState(-1); // nothing revealed until crossed
  const [atEnd, setAtEnd] = useState(false);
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
            // Outro counts as one step past the last milestone
            if (self.progress >= OUTRO_AT) idx = MILESTONES.length;
            if (idx !== lastIdx.current) {
              lastIdx.current = idx;
              setActive(idx);
            }
            // Reveal scroll-to-top only at the very end of the journey
            setAtEnd(self.progress >= 0.995);
          },
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return { sectionRef, pathRef, planeRef, points, active, atEnd };
}
