import type { Metadata } from "next";
import { Suspense } from "react";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { JsonLd } from "@/components/ui/JsonLd";
import { GallerySkeleton } from "@/components/ui/LoadingSkeleton";
import { PageHero } from "@/components/ui/PageHero";
import { breadcrumbJsonLd, buildMetadata, webPageJsonLd } from "@/lib/seo";
import { getGalleryImages } from "@/services/galleryService";

const description =
  "Browse photographs from Imdadiya Baitul-Maal Trust community events, charity activities and programmes.";

export const metadata: Metadata = buildMetadata({ title: "Gallery", description, path: "/gallery" });

async function GalleryContent() {
  const images = await getGalleryImages();
  return <GalleryGrid images={images} />;
}

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ name: "Gallery", description, path: "/gallery", type: "CollectionPage" }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Gallery", path: "/gallery" },
          ]),
        ]}
      />
      <PageHero title="Photo Gallery" description={description} breadcrumb="Gallery" />
      <section aria-label="Photo gallery" className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mx-auto mb-8 max-w-2xl rounded-2xl bg-accent-soft px-5 py-3 text-center text-sm text-brand-800">
            The images below are <strong>sample placeholders</strong>, not photographs of the trust&apos;s work.
          </p>
          <Suspense fallback={<GallerySkeleton count={9} />}>
            <GalleryContent />
          </Suspense>
        </div>
      </section>
    </>
  );
}
