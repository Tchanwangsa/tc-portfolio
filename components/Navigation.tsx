import { Section } from "@/app/page";

export function Navigation({ sections }: { sections: Section[] }) {
  return (
    <nav className="flex flex-col text-base font-mono items-end gap-1.5">
      {sections.map((section) => (
        <span
          key={section.title}
          className="group relative overflow-hidden cursor-pointer block leading-none py-[0.15em]"
        >
          {/* Original text — shoots upward and clips out on hover */}
          <span className="block transition-transform duration-500 ease-out group-hover:-translate-y-[150%]">
            <span className="text-muted">&#91;</span>
            {section.title}
            <span className="text-muted">&#93;</span>
          </span>
          {/* Clone — pops in from below with font-medium on hover */}
          <span className="absolute inset-0 flex items-center justify-end translate-y-[150%] transition-transform duration-500 ease-out group-hover:translate-y-0 font-medium">
            <span className="text-muted">&#91;</span>
            {section.title}
            <span className="text-muted">&#93;</span>
          </span>
        </span>
      ))}
    </nav>
  );
}
