import Link from "next/link";
import { Logo } from "@/components/Logo";
import { FlipButton } from "@/components/FlipButton";
import { flagReturnToLanding } from "@/lib/navState";

/** Fixed header — logo home link (left) + back-home flip button (right). */
export function FlightHeader() {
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
        href="/"
        scroll={false}
        transitionTypes={["nav-down"]}
        onNavigate={flagReturnToLanding}
      >
        Back home
      </FlipButton>
    </div>
  );
}
