import { PageContent } from "@/components/PageContent";

export interface Section {
  title: string;
  ref?: React.RefObject<HTMLDivElement>; // Ref (for scrolling, later)
}

const SECTIONS: Section[] = [
  {
    title: "ABOUT",
  },
  {
    title: "WORK",
  },
  {
    title: "VALUES",
  },
  {
    title: "CONTACT",
  },
];

export default function Home() {
  return <PageContent sections={SECTIONS} />;
}
