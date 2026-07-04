"use client";

import { Section } from "@/lib/sections";
import { FlipLabel } from "@/components/FlipLabel";
import { useRiseIn } from "@/hooks/useRiseIn";

export function Navigation({
  sections,
  startAnimation = true,
}: {
  sections: Section[];
  startAnimation?: boolean;
}) {
  const scope = useRiseIn({ enabled: startAnimation });

  return (
    <nav
      ref={scope}
      className="flex flex-row text-sm font-sans font-medium items-end gap-8"
    >
      {sections.map((section) => (
        <div
          key={section.title}
          className={`group relative overflow-hidden cursor-pointer px-3 py-1.5 ${
            startAnimation ? "" : "invisible"
          }`}
        >
          <FlipLabel
            panelClassName="bg-[#454545]"
            flipClassName="text-white"
            align="start"
            labelClassName="rise-item"
            labelStyle={{ transform: "translateY(100%)" }}
          >
            {section.title}
          </FlipLabel>
        </div>
      ))}
    </nav>
  );
}
