import { FlipButton } from "@/components/FlipButton";
import { StoryCard } from "./StoryCard";

/**
 * Closing "what's next" block — revealed as the plane banks into its final
 * dive. Sits low and right so it reads next to the vertical dive line.
 */
export function OutroCard({ revealed }: { revealed: boolean }) {
  return (
    <StoryCard
      subheading="What's next?"
      heading={<>THE FUTURE</>}
      body="Taking a deep interest in AI — implementing solutions, researching the space, and pursuing a future career in software and AI roles."
      revealed={revealed}
      align="left"
      positionClassName="top-[84%] left-[16%]"
    >
      <FlipButton href="mailto:tchanwangsa@gmail.com" className="mt-2">
        Reach out
      </FlipButton>
    </StoryCard>
  );
}
