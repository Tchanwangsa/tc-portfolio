import type { GalleryProjectData } from "./galleryData";

/**
 * One gallery entry: blank landscape media panel with the caption row
 * beneath — name on the left, year over category on the right. Purely
 * presentational; all motion lives on the owning column.
 */
export function GalleryCard({ project }: { project: GalleryProjectData }) {
  return (
    <figure>
      <div className="aspect-[3/2] w-full rounded-md border border-white/15 bg-neutral-700 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.6)]" />
      <figcaption className="mt-3 flex items-start justify-between gap-4">
        <h3 className="font-display text-xl font-black uppercase leading-none tracking-tight md:text-2xl">
          {project.name}
        </h3>
        <div className="shrink-0 text-right font-mono text-xs text-muted">
          <div>{project.year}</div>
          <div className="uppercase">{project.category}</div>
        </div>
      </figcaption>
    </figure>
  );
}
