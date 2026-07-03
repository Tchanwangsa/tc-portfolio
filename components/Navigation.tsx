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
      className="flex flex-row text-base font-mono items-end gap-1.5"
    >
      {sections.map((section, i) => (
        <div key={section.title} className="overflow-hidden">
          <span
            className={`nav-item-${i} group relative overflow-hidden cursor-pointer block leading-none py-[0.15em] backdrop-blur-xl bg-background/10 px-1 rounded`}
            style={{ transform: "translateY(100%)" }}
          >
            {/* Original text — shoots upward and clips out on hover */}
            <span className="block transition-transform duration-500 ease-out group-hover:-translate-y-[150%]">
              <span className="text-muted">&#91;</span>
              {section.title}
              <span className="text-muted">&#93;</span>
            </span>
            {/* Clone — pops in from below with font-medium on hover */}
            <span className="absolute inset-0 flex items-center justify-end translate-y-[150%] transition-transform duration-500 ease-out group-hover:translate-y-0 font-medium">
              <span className="text-muted">&#91;</span>
              {section.title}
              <span className="text-muted">&#93;</span>
            </span>
          </span>
        </div>
      ))}
    </nav>
  );
}
