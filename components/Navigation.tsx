import { Section } from "@/app/page";

export function Navigation({ sections }: { sections: Section[] }) {
  return (
    <nav className="flex flex-col gap-3">
      <div className="flex flex-col text-base font-mono items-end">
        {sections.map((section) => (
          <span key={section.title} className="transition-all hover:scale-105">
            <span className="text-muted">&#91;</span>
            {section.title}
            <span className="text-muted">&#93;</span>
          </span>
        ))}
      </div>
    </nav>
  );
}
