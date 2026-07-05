/**
 * Entries for the project gallery — the masonry wall closing the projects
 * page. Flat list; the gallery deals them round-robin into its columns, so
 * order here controls placement (item n lands in column n % 4). All panels
 * are landscape; images are blank placeholders until real work ships.
 */
export interface GalleryProjectData {
  id: string;
  name: string;
  year: string;
  category: string;
}

export const GALLERY_PROJECTS: GalleryProjectData[] = [
  { id: "gal-1", name: "Project one", year: "2026", category: "AI" },
  { id: "gal-2", name: "Project two", year: "2025", category: "Frontend" },
  { id: "gal-3", name: "Project three", year: "2025", category: "Backend" },
  { id: "gal-4", name: "Project four", year: "2026", category: "Fullstack" },
  { id: "gal-5", name: "Project five", year: "2024", category: "Coursework" },
  { id: "gal-6", name: "Project six", year: "2025", category: "AI" },
];
