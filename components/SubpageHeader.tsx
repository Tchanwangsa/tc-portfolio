"use client";

import Link from "next/link";
import { Logo } from "@/components/Logo";
import { FlipButton } from "@/components/FlipButton";
import { flagReturnToLanding } from "@/lib/navState";

/**
 * Fixed subpage header — logo home link (left) + back flip button (right).
 * The back button navigates "down" the sheet stack: home ← about ← journey.
 * Only navigations that land on home flag the return-to-landing state.
 */
export function SubpageHeader({
  backHref = "/",
  backLabel = "Back home",
}: {
  backHref?: string;
  backLabel?: string;
}) {
  const landsOnHome = backHref === "/";
  return (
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
      <FlipButton
        href={backHref}
        scroll={false}
        transitionTypes={["nav-down"]}
        onNavigate={landsOnHome ? flagReturnToLanding : undefined}
      >
        {backLabel}
      </FlipButton>
    </div>
  );
}
