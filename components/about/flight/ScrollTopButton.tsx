"use client";

import { ChevronsUp } from "lucide-react";

/**
 * Transparent "scroll to top" button — fades in only at the very end of the
 * journey (revealed) and smooth-scrolls the page back to the top.
 */
export function ScrollTopButton({ revealed }: { revealed: boolean }) {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`absolute bottom-[1%] left-1/2 -translate-x-1/2 cursor-pointer bg-transparent px-8 py-3 font-mono text-sm uppercase tracking-widest text-white/70 transition-all duration-700 ease-out hover:border-white hover:text-white ${
        revealed
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-8 pointer-events-none"
      }`}
    >
      Scroll to top <ChevronsUp className="inline-block w-4 h-4" />
    </button>
  );
}
