import { PageShell } from "@/components/PageShell";
import { ViewTransition } from "@/components/ViewTransition";
import { SHEET_LEAF } from "@/lib/sheetTransitions";

export default function ProjectsPage() {
  return (
    <ViewTransition {...SHEET_LEAF}>
      <div>
        <PageShell title="Projects" />
      </div>
    </ViewTransition>
  );
}
