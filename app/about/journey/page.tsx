import { ViewTransition } from "@/components/ViewTransition";
import { FlightJourney } from "@/components/about/FlightJourney";
import { SHEET_LEAF } from "@/lib/sheetTransitions";

export default function JourneyPage() {
  return (
    <ViewTransition {...SHEET_LEAF}>
      <div className="bg-foreground text-white min-h-screen">
        <FlightJourney />
      </div>
    </ViewTransition>
  );
}
