"use client";

import Link from "next/link";
import { FlipLabel } from "@/components/FlipLabel";
import { useRiseIn } from "@/hooks/useRiseIn";

const LINKS = [
  { title: "HOBBIES", href: "/about/hobbies" },
  { title: "JOURNEY", href: "/about/journey" },
  { title: "CONTACT", href: "/about/contact" },
];

/**
 * About landing hub — full-screen stack of oversized nav links, sharing the
 * FlipLabel hover language at display size. Links slide "up" the sheet
 * stack, so they navigate with the nav-up transition type.
 */
export function AboutHub() {
  const scope = useRiseIn({ duration: 0.6, startDelay: 0.15 });

  return (
    <nav
      ref={scope}
      className="flex min-h-screen flex-col items-center justify-center gap-2 font-display uppercase"
    >
      {LINKS.map((link) => (
        <Link
          key={link.title}
          href={link.href}
          scroll={false}
          transitionTypes={["nav-up"]}
          className="group relative overflow-hidden cursor-pointer px-10 py-3"
        >
          <FlipLabel
            labelClassName="rise-item text-5xl md:text-7xl font-black"
            labelStyle={{ transform: "translateY(100%)" }}
          >
            {link.title}
          </FlipLabel>
        </Link>
      ))}
    </nav>
  );
}
