import { PageShell } from "@/components/PageShell";
import { ViewTransition } from "@/components/ViewTransition";

export default function AboutPage() {
  return (
    <ViewTransition
      enter={{ "nav-up": "sheet-up-in", default: "none" }}
      exit={{ "nav-down": "sheet-hold", default: "none" }}
      default="none"
    >
      <div>
        <PageShell title="About me" />
      </div>
    </ViewTransition>
  );
}
