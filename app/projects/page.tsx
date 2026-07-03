import { PageShell } from "@/components/PageShell";
import { ViewTransition } from "@/components/ViewTransition";

export default function ProjectsPage() {
  return (
    <ViewTransition
      enter={{ "nav-up": "sheet-up-in", default: "none" }}
      exit={{ "nav-down": "sheet-hold", default: "none" }}
      default="none"
    >
      <div>
        <PageShell title="Projects" />
      </div>
    </ViewTransition>
  );
}
