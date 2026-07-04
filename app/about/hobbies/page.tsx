import { ViewTransition } from "@/components/ViewTransition";
import { SubpageHeader } from "@/components/SubpageHeader";

export default function HobbiesPage() {
  return (
    <ViewTransition
      enter={{ "nav-up": "sheet-up-in", default: "none" }}
      exit={{ "nav-down": "sheet-hold", default: "none" }}
      default="none"
    >
      <div className="relative bg-foreground text-white min-h-screen">
        <SubpageHeader backHref="/about" backLabel="Back to about" />
        <div className="flex min-h-screen items-center justify-center font-display uppercase">
          <p className="text-2xl font-black tracking-wide text-white/60">
            Hobbies — coming soon
          </p>
        </div>
      </div>
    </ViewTransition>
  );
}
