import Image from "next/image";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GallerySkeleton } from "@/components/ui/LoadingSkeleton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getGalleryImages } from "@/services/galleryService";

async function PreviewGrid() {
  const images = await getGalleryImages({ limit: 6 });
  if (images.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-brand-200 p-10 text-center text-ink-soft">
        Photos will be shown here soon.
      </p>
    );
  }
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((img) => (
        <li key={img.id}>
          <figure className="group relative overflow-hidden rounded-3xl shadow-card transition-shadow duration-300 hover:shadow-card-hover">
            <Image
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-900/90 to-transparent p-4 pt-10 text-sm font-medium text-white">
              {img.caption}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

export function GalleryPreview() {
  return (
    <section aria-labelledby="gallery-preview-heading" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="gallery-preview-heading"
          eyebrow="Photo Gallery"
          title="Moments From the Community"
          description="Sample images are shown until the trust's own photographs are added."
        />
        <div className="mt-12">
          <Suspense fallback={<GallerySkeleton />}>
            <PreviewGrid />
          </Suspense>
        </div>
        <div className="mt-10 text-center">
          <Button href="/gallery" variant="outline">
            View Gallery
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
