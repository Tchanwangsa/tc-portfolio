import { PageContent } from "@/components/PageContent";
import { ViewTransition } from "@/components/ViewTransition";

export interface Section {
  title: string;
  href?: string;
  ref?: React.RefObject<HTMLDivElement>; // Ref (for scrolling, later)
}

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
    <ViewTransition
      enter={{ "nav-down": "sheet-home-in", default: "none" }}
      exit={{ "nav-up": "sheet-up-out", default: "none" }}
      default="none"
    >
      <div>
        <PageContent sections={SECTIONS} />
      </div>
    </ViewTransition>
  );
}
