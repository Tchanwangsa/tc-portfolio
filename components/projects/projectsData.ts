import type { LucideIcon } from "lucide-react";
import { Code, Globe, Rocket, Terminal, Zap } from "lucide-react";

/**
 * Section definitions for the projects showcase. Each section is one scene:
 * a display title plus a row of 3–8 cards that flip up as they scroll into
 * view — the fewer the cards, the bigger each one renders.
 *
 * A section is all-panel or all-icon, never mixed — the union below makes
 * a mixed section a type error, not a runtime surprise:
 *  - kind "panel": blank rounded panels (placeholders until imagery ships).
 *  - kind "icon":  chromeless floating icons, one per card.
 */
export interface PanelCardData {
  id: string;
  title: string;
}

export interface IconCardData {
  id: string;
  title: string;
  icon: LucideIcon;
}

export type ProjectCardData = PanelCardData | IconCardData;

interface SectionBase {
  id: string;
  titleLines: string[];
  subtitle: string;
}

export type ProjectSectionData =
  | (SectionBase & { kind: "panel"; cards: PanelCardData[] })
  | (SectionBase & { kind: "icon"; cards: IconCardData[] });

export const PROJECT_SECTIONS: ProjectSectionData[] = [
  {
    id: "websites",
    kind: "panel",
    titleLines: ["Websites &", "Landing pages"],
    subtitle:
      "High-end sites and landing pages built to perform. Case studies coming soon.",
    cards: [
      { id: "web-1", title: "Web project one" },
      { id: "web-2", title: "Web project two" },
      { id: "web-3", title: "Web project three" },
      { id: "web-4", title: "Web project four" },
    ],
  },
  {
    id: "experiments",
    kind: "icon",
    titleLines: ["Tools &", "Experiments"],
    subtitle:
      "Side projects, tiny tools, and rabbit holes that ate whole weekends.",
    cards: [
      { id: "exp-1", title: "Experiment one", icon: Terminal },
      { id: "exp-2", title: "Experiment two", icon: Code },
      { id: "exp-3", title: "Experiment three", icon: Rocket },
      { id: "exp-4", title: "Experiment four", icon: Zap },
      { id: "exp-5", title: "Experiment five", icon: Globe },
    ],
  },
];
