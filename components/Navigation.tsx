"use client";

import { Section } from "@/app/page";
import { useAnimate } from "framer-motion";
import { useEffect } from "react";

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
      className="flex flex-row text-sm font-sans items-end gap-8"
    >
      {sections.map((section, i) => (
        <div
          key={section.title}
          className={`group relative overflow-hidden cursor-pointer px-3 py-1.5 ${
            startAnimation ? "" : "invisible"
          }`}
        >
          {/* Hover panel — bg flips up from below like the text */}
          <div className="absolute inset-0 translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0">
            <div className="absolute inset-0 bg-[#454545]" />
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
