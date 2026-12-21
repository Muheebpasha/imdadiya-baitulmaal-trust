"use client";

import { useMemo, useState } from "react";
import { ImageOff } from "lucide-react";
import { galleryCategories } from "@/data/gallery";
import { cn } from "@/lib/utils";
import type { GalleryFilter, GalleryImage } from "@/types/gallery";
import { GalleryCard } from "./GalleryCard";
import { ImageLightbox } from "./ImageLightbox";

interface GalleryGridProps {
  images: GalleryImage[];
}

export function GalleryGrid({ images }: GalleryGridProps) {
  const [filter, setFilter] = useState<GalleryFilter>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const visible = useMemo(
    () => (filter === "all" ? images : images.filter((img) => img.category === filter)),
    [images, filter],
  );

  return (
    <div>
      <div role="group" aria-label="Filter photos by category" className="flex flex-wrap justify-center gap-2">
        {galleryCategories.map((category) => {
          const active = category.value === filter;
          return (
            <button
              key={category.value}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(category.value)}
              className={cn(
                "min-h-11 rounded-full border px-5 py-2 text-sm font-semibold transition-all duration-200",
                active
                  ? "border-brand-700 bg-brand-700 text-white shadow-card"
                  : "border-brand-200 bg-white text-brand-800 hover:border-brand-500 hover:bg-brand-50",
              )}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-center text-sm text-ink-soft" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "photo" : "photos"}
      </p>

      {visible.length === 0 ? (
        <div className="mx-auto mt-8 flex max-w-md flex-col items-center rounded-3xl border border-dashed border-brand-200 p-10 text-center">
          <ImageOff className="h-10 w-10 text-brand-500" aria-hidden="true" />
          <p className="mt-4 text-lg font-semibold text-brand-800">No photos in this category yet</p>
          <p className="mt-1 text-ink-soft">Please check another category or come back soon.</p>
        </div>
      ) : (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {visible.map((image, i) => (
            <li key={image.id} className="animate-fade-up" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
              <GalleryCard image={image} priority={i < 3} onOpen={() => setOpenIndex(i)} />
            </li>
          ))}
        </ul>
      )}

      <ImageLightbox images={visible} index={openIndex} onClose={() => setOpenIndex(null)} onNavigate={setOpenIndex} />
    </div>
  );
}
