import { ViewTransition } from "@/components/ViewTransition";
import { SubpageHeader } from "@/components/SubpageHeader";
import { SHEET_LEAF } from "@/lib/sheetTransitions";

/** Dark leaf-page placeholder for about subpages awaiting real content. */
export function SubpagePlaceholder({ label }: { label: string }) {
  return (
    <ViewTransition {...SHEET_LEAF}>
      <div className="relative bg-foreground text-white min-h-screen">
        <SubpageHeader backHref="/about" backLabel="Back to about" />
        <div className="flex min-h-screen items-center justify-center font-display uppercase">
          <p className="text-2xl font-black tracking-wide text-white/60">
            {label} — coming soon
          </p>
        </div>
      </div>
    </ViewTransition>
  );
}
