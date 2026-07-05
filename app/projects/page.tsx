import { ViewTransition } from "@/components/ViewTransition";
import { SubpageHeader } from "@/components/SubpageHeader";
import { ProjectsShowcase } from "@/components/projects/ProjectsShowcase";
import { SHEET_LEAF } from "@/lib/sheetTransitions";

export default function ProjectsPage() {
  return (
    <ViewTransition {...SHEET_LEAF}>
      <div className="relative bg-foreground text-white">
        {/* Zero-height sticky shell keeps the absolute-positioned header
            pinned over the scrolling scenes below */}
        <div className="sticky top-0 z-20 h-0">
          <SubpageHeader />
        </div>
        <ProjectsShowcase />
      </div>
    </ViewTransition>
  );
}
