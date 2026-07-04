import { ViewTransition } from "@/components/ViewTransition";
import { SubpageHeader } from "@/components/SubpageHeader";
import { AboutHub } from "@/components/about/AboutHub";

/**
 * About hub — middle of the sheet stack (home ← about ← journey/hobbies/
 * contact). Enters from below going forward, slides down over a held child
 * page coming back; exits upward toward children, holds under home.
 */
export default function AboutPage() {
  return (
    <ViewTransition
      enter={{ "nav-up": "sheet-up-in", "nav-down": "sheet-home-in", default: "none" }}
      exit={{ "nav-up": "sheet-up-out", "nav-down": "sheet-hold", default: "none" }}
      default="none"
    >
      <div className="relative bg-foreground text-white min-h-screen">
        <SubpageHeader />
        <AboutHub />
      </div>
    </ViewTransition>
  );
}
