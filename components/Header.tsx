import { Section } from "@/app/page";
import { WeeklyStats } from "./WeeklyStats";
import { Navigation } from "./Navigation";

export function Header({
  sections,
}: Readonly<{
  sections: Section[];
}>) {
  return (
    <div className="flex w-full justify-between uppercase py-4">
      <WeeklyStats />
      <Navigation sections={sections} />
    </div>
  );
}
