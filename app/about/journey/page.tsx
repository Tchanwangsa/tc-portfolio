import { ViewTransition } from "@/components/ViewTransition";
import { FlightJourney } from "@/components/about/FlightJourney";
import { PullUpToExit } from "@/components/PullUpToExit";
import { SHEET_LEAF } from "@/lib/sheetTransitions";

/** Sensitivity of the scroll-up-to-exit gesture: total upward wheel/touch
 * distance (px) at the page top needed to trigger the return to /about.
 * Lower = touchier, higher = more deliberate. */
const PULL_TO_ABOUT_THRESHOLD = 600;

export default function JourneyPage() {
  return (
    <ViewTransition {...SHEET_LEAF}>
      <div className="bg-foreground text-white min-h-screen">
        <PullUpToExit href="/about" threshold={PULL_TO_ABOUT_THRESHOLD} />
        <FlightJourney />
      </div>
    </ViewTransition>
  );
}
