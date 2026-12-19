export type GalleryCategory = "community-events" | "charity-activities" | "programmes" | "other-activities";

export type GalleryFilter = "all" | GalleryCategory;

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  width: number;
  height: number;
  /** True while the image is a stand-in, not an actual trust photograph. */
  isPlaceholder: boolean;
}

export interface GalleryCategoryOption {
  value: GalleryFilter;
  label: string;
}
