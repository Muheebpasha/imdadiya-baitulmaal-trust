import { siteConfig } from "@/config/site";
import { galleryImages } from "@/data/gallery";
import type { GalleryFilter, GalleryImage } from "@/types/gallery";
import { apiRequest } from "./apiClient";

export interface GalleryQuery {
  category?: GalleryFilter;
  limit?: number;
}

/** GET /api/v1/gallery — falls back to local sample data until the backend is enabled. */
export async function getGalleryImages(query: GalleryQuery = {}): Promise<GalleryImage[]> {
  let images: GalleryImage[];

  if (siteConfig.api.enabled) {
    const qs = new URLSearchParams();
    if (query.category && query.category !== "all") qs.set("category", query.category);
    const suffix = qs.toString() ? `?${qs.toString()}` : "";
    images = await apiRequest<GalleryImage[]>(`/gallery${suffix}`);
  } else {
    images =
      query.category && query.category !== "all"
        ? galleryImages.filter((img) => img.category === query.category)
        : [...galleryImages];
  }

  return query.limit ? images.slice(0, query.limit) : images;
}
