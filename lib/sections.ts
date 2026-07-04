/** A top-level nav destination shown in the hero nav / landing overlay. */
export interface Section {
  title: string;
  href?: string;
  ref?: React.RefObject<HTMLDivElement>; // Ref (for scrolling, later)
}
