"use client";

import Image from "next/image";
import { Maximize2 } from "lucide-react";
import type { GalleryImage } from "@/types/gallery";

interface GalleryCardProps {
  image: GalleryImage;
  onOpen: () => void;
  priority?: boolean;
}

export function GalleryCard({ image, onOpen, priority = false }: GalleryCardProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open image: ${image.caption}`}
      className="group relative block w-full overflow-hidden rounded-3xl skeleton text-left shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
        priority={priority}
        loading={priority ? undefined : "lazy"}
        className="relative z-[1] aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <span className="absolute right-3 z-10 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-800 opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        <Maximize2 className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="absolute inset-x-0 z-10 bottom-0 bg-gradient-to-t from-brand-900/90 to-transparent p-4 pt-10 text-sm font-medium text-white">
        {image.caption}
      </span>
    </button>
  );
}
