/**
 * Hobby definitions for the hobbies showcase. Adding a hobby means adding
 * an entry here (and dropping its video in /public) — no component changes.
 */
export interface Hobby {
  id: string;
  label: string;
  description: string;
  videoSrc: string;
}

export const HOBBIES: Hobby[] = [
  {
    id: "football",
    label: "Football",
    description:
      "Weekend five-a-sides and a lifelong excuse to shout at the TV. Midfield by preference, wherever needed by reality.",
    videoSrc: "/hobbies_football.mp4",
  },
  {
    id: "skiing",
    label: "Skiing",
    description:
      "Chasing fresh snow every winter. Equal parts carving groomers and apologising to moguls.",
    videoSrc: "/hobbies_ski.mp4",
  },
  {
    id: "running",
    label: "Running",
    description:
      "Early-morning kilometres to reset the head. Training for the next half marathon, always.",
    videoSrc: "/hobbies_running.mp4",
  },
  {
    id: "coding",
    label: "Coding",
    description:
      "Side projects, tiny tools, and the occasional rabbit hole that eats a whole weekend. This site is one of them.",
    videoSrc: "/intro_vid.mp4",
  },
];
