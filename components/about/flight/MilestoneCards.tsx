import { MILESTONES } from "./flightData";
import { StoryCard } from "./StoryCard";

/** Milestone stories — fade in as each node is crossed (active >= i). */
export function MilestoneCards({ active }: { active: number }) {
  return (
    <>
      {MILESTONES.map((m, i) => (
        <StoryCard
          key={m.code}
          subheading={m.subheading}
          heading={m.heading}
          body={m.body}
          revealed={active >= i}
          align={m.side}
          positionClassName={m.side === "right" ? "right-[7%]" : "left-[7%]"}
          style={{ top: m.top }}
        />
      ))}
    </>
  );
}
