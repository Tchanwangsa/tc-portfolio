import { ViewTransition } from "@/components/ViewTransition";
import { SubpageHeader } from "@/components/SubpageHeader";
import { PullUpToExit } from "@/components/PullUpToExit";
import { HobbiesShowcase } from "@/components/about/hobbies/HobbiesShowcase";
import { SHEET_LEAF } from "@/lib/sheetTransitions";

/** Sensitivity of the scroll-up-to-exit gesture: total upward wheel/touch
 * distance (px) at the page top needed to trigger the return to /about. */
const PULL_TO_ABOUT_THRESHOLD = 600;

export default function HobbiesPage() {
  return (
    <ViewTransition {...SHEET_LEAF}>
      <div className="relative h-dvh overflow-hidden bg-foreground text-white">
        <PullUpToExit href="/about" threshold={PULL_TO_ABOUT_THRESHOLD} />
        <SubpageHeader backHref="/about" backLabel="Back to about" />
        <HobbiesShowcase />
      </div>
    </ViewTransition>
  );
}
