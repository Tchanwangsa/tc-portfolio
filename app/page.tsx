import { PageContent } from "@/components/PageContent";
import { ViewTransition } from "@/components/ViewTransition";
import { SHEET_ROOT } from "@/lib/sheetTransitions";
import { Section } from "@/lib/sections";

const SECTIONS: Section[] = [
  {
    title: "PROJECTS",
    href: "/projects",
  },
  {
    title: "ABOUT ME",
    href: "/about",
  },
];

export default function Home() {
  return (
    <ViewTransition {...SHEET_ROOT}>
      <div>
        <PageContent sections={SECTIONS} />
      </div>
    </ViewTransition>
  );
}
