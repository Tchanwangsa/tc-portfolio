"use client";

import { Section } from "@/app/page";
import { useAnimate } from "framer-motion";
import { useEffect } from "react";

// Adjust the nav item's dashed border here.
const DASH_LENGTH = 6; // length of each dash, in px
const DASH_GAP = 6; // gap between dashes, in px
const BORDER_WIDTH = 2; // border thickness, in px
const BORDER_COLOR = "#454545";
const HOVER_BORDER_COLOR = "rgba(255, 255, 255)";

export function Navigation({
  sections,
  startAnimation = true,
}: {
  sections: Section[];
  startAnimation?: boolean;
}) {
  const [scope, animate] = useAnimate();

  useEffect(() => {
    if (!startAnimation) return;
    sections.forEach((_, i) => {
      animate(
        `.nav-item-${i}`,
        { y: ["100%", "0%"] },
        { duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 },
      );
    });
  }, [animate, sections, startAnimation]);

  return (
    <nav
      ref={scope}
      className="flex flex-row text-base font-mono items-end gap-4"
    >
      {sections.map((section, i) => (
        <div
          key={section.title}
          className={`group relative overflow-hidden cursor-pointer px-3 py-2 ${
            startAnimation ? "" : "invisible"
          }`}
        >
          {/* Base dashed border — always visible */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <rect
              x={BORDER_WIDTH / 2}
              y={BORDER_WIDTH / 2}
              width={`calc(100% - ${BORDER_WIDTH}px)`}
              height={`calc(100% - ${BORDER_WIDTH}px)`}
              fill="none"
              stroke={BORDER_COLOR}
              strokeWidth={BORDER_WIDTH}
              strokeDasharray={`${DASH_LENGTH} ${DASH_GAP}`}
            />
          </svg>
          {/* Hover panel — black bg + white border, flips up from below like the text */}
          <div className="absolute inset-0 translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0">
            <div className="absolute inset-0 bg-[#454545]" />
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <rect
                x={BORDER_WIDTH / 2}
                y={BORDER_WIDTH / 2}
                width={`calc(100% - ${BORDER_WIDTH}px)`}
                height={`calc(100% - ${BORDER_WIDTH}px)`}
                fill="none"
                stroke={HOVER_BORDER_COLOR}
                strokeWidth={BORDER_WIDTH}
                strokeDasharray={`${DASH_LENGTH} ${DASH_GAP}`}
              />
            </svg>
          </div>
          <span
            className={`nav-item-${i} relative block leading-none`}
            style={{ transform: "translateY(100%)" }}
          >
            {/* Original text — shoots upward and clips out on hover */}
            <span className="block transition-transform duration-500 ease-out group-hover:-translate-y-[150%] font-medium">
              {section.title}
            </span>
            {/* Clone — pops in from below in white/bold on hover */}
            <span className="absolute inset-0 flex items-center justify-start translate-y-[150%] transition-transform duration-500 ease-out group-hover:translate-y-0 text-white font-medium">
              {section.title}
            </span>
          </span>
        </div>
      ))}
    </nav>
  );
}
