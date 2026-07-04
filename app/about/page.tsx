import { ViewTransition } from "@/components/ViewTransition";
import { SubpageHeader } from "@/components/SubpageHeader";
import { AboutHub } from "@/components/about/AboutHub";
import { SHEET_MID } from "@/lib/sheetTransitions";

/**
 * About hub — middle of the sheet stack (home ← about ← journey/hobbies/
 * contact): enters from below going forward, slides down over a held child
 * page coming back.
 */
export default function AboutPage() {
  return (
    <ViewTransition {...SHEET_MID}>
      <div className="relative bg-foreground text-white min-h-screen">
        <SubpageHeader />
        <AboutHub />
      </div>
    </ViewTransition>
  );
}
