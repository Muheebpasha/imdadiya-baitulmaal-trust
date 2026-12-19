"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryImage } from "@/types/gallery";

interface ImageLightboxProps {
  images: GalleryImage[];
  /** Index of the open image, or null when closed. */
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

/** Full-screen preview built on the native <dialog> element (focus trap + Escape handled by the browser). */
export function ImageLightbox({ images, index, onClose, onNavigate }: ImageLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpen = index !== null;
  const count = images.length;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = "hidden";
    }
    if (!isOpen && dialog.open) dialog.close();
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const go = useCallback(
    (delta: number) => {
      if (index === null || count === 0) return;
      onNavigate((index + delta + count) % count);
    },
    [index, count, onNavigate],
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, go]);

  const image = index !== null ? images[index] : undefined;

  return (
    <dialog
      ref={dialogRef}
      aria-label="Image preview"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-brand-900/95 backdrop:backdrop-blur-sm"
    >
      {image && (
        <div className="animate-fade-in flex h-full w-full flex-col items-center justify-center gap-4 p-4 sm:p-10">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="absolute right-4 top-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
          {count > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous image"
                className="absolute left-2 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30 sm:left-6"
              >
                <ChevronLeft className="h-7 w-7" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next image"
                className="absolute right-2 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30 sm:right-6"
              >
                <ChevronRight className="h-7 w-7" aria-hidden="true" />
              </button>
            </>
          )}
          <Image
            key={image.id}
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="100vw"
            className="animate-fade-in max-h-[75vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
          />
          <p className="text-center text-white">
            <span className="block text-lg font-semibold">{image.caption}</span>
            <span className="text-sm text-white/70" aria-live="polite">
              {(index ?? 0) + 1} / {count}
            </span>
          </p>
        </div>
      )}
    </dialog>
  );
}
