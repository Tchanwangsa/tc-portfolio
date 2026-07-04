import { ViewTransition } from "@/components/ViewTransition";
import { FlightJourney } from "@/components/about/FlightJourney";

export default function JourneyPage() {
  return (
    <ViewTransition
      enter={{ "nav-up": "sheet-up-in", default: "none" }}
      exit={{ "nav-down": "sheet-hold", default: "none" }}
      default="none"
    >
      <div className="bg-foreground text-white min-h-screen">
        <FlightJourney />
      </div>
    </ViewTransition>
  );
}
