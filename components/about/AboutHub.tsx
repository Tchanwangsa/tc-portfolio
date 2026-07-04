"use client";

import Link from "next/link";
import { useAnimate } from "framer-motion";
import { useEffect } from "react";

const LINKS = [
  { title: "HOBBIES", href: "/about/hobbies" },
  { title: "JOURNEY", href: "/about/journey" },
  { title: "CONTACT", href: "/about/contact" },
];

/**
 * About landing hub — full-screen stack of oversized nav links. Same flip
 * hover language as the home nav / FlipButton (white panel rises, label pops
 * back in black), scaled up to display size. Links slide "up" the sheet
 * stack, so they navigate with the nav-up transition type.
 */
export function AboutHub() {
  const [scope, animate] = useAnimate();

  useEffect(() => {
    LINKS.forEach((_, i) => {
      animate(
        `.hub-item-${i}`,
        { y: ["100%", "0%"] },
        { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.15 + i * 0.1 },
      );
    });
  }, [animate]);

  return (
    <nav
      ref={scope}
      className="flex min-h-screen flex-col items-center justify-center gap-2 font-display uppercase"
    >
      {LINKS.map((link, i) => (
        <Link
          key={link.title}
          href={link.href}
          scroll={false}
          transitionTypes={["nav-up"]}
          className="group relative overflow-hidden cursor-pointer px-10 py-3"
        >
          {/* Hover panel — white bg flips up from below */}
          <div className="absolute inset-0 translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0">
            <div className="absolute inset-0 bg-white" />
          </div>
          <span
            className={`hub-item-${i} relative block overflow-hidden text-5xl md:text-7xl font-black leading-none`}
            style={{ transform: "translateY(100%)" }}
          >
            {/* Base label (white) — shoots up and clips out on hover */}
            <span className="block text-center transition-transform duration-500 ease-out group-hover:-translate-y-[110%]">
              {link.title}
            </span>
            {/* Clone — pops in from below in black on hover */}
            <span className="absolute inset-0 flex items-center justify-center translate-y-[110%] transition-transform duration-500 ease-out group-hover:translate-y-0 text-black">
              {link.title}
            </span>
          </span>
        </Link>
      ))}
    </nav>
  );
}
