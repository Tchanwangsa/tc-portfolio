"use client";

import Link from "next/link";
import { Logo } from "@/components/Logo";

/**
 * Shared shell for the placeholder subpages (projects / about).
 * The home link plays the reverse sheet transition ("nav-down": home slides
 * down over this page) and flags the return so home restores its settled
 * (full-screen video) state instead of replaying the intro at the top.
 */
export function PageShell({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <main className="min-h-screen w-full max-w-7xl mx-auto px-4 py-6 flex flex-col gap-12 font-display">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          scroll={false}
          transitionTypes={["nav-down"]}
          onNavigate={() => sessionStorage.setItem("return-to-landing", "1")}
          aria-label="Back to home"
        >
          <Logo className="w-12 h-12" />
        </Link>
        <Link
          href="/"
          scroll={false}
          transitionTypes={["nav-down"]}
          onNavigate={() => sessionStorage.setItem("return-to-landing", "1")}
          className="font-mono text-sm uppercase tracking-widest text-muted hover:text-foreground transition-colors"
        >
          [ Back home ]
        </Link>
      </div>

      <h1 className="text-6xl md:text-8xl font-bold uppercase tracking-tight">
        {title}
      </h1>

      <div className="font-mono text-base text-muted max-w-xl">
        {children ?? <p>Coming soon — this page is a placeholder.</p>}
      </div>
    </main>
  );
}
