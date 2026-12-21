import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Slide } from "@/types/slider";

const needsUnoptimized = (url: string) => !url.startsWith("/") || url.endsWith(".svg");

/** One slide (image, contrast overlay, text and buttons). Used by the public slider and the admin preview. */
export function SlideView({ slide, priority = false }: { slide: Slide; priority?: boolean }) {
  const { desktopImage, mobileImage, primaryCta, secondaryCta } = slide;
  const isPlaceholder = desktopImage.isPlaceholder || mobileImage?.isPlaceholder;

  return (
    <div className="relative h-full w-full overflow-hidden bg-brand-900">
      <Image
        src={desktopImage.url}
        alt={desktopImage.alt}
        fill
        sizes="100vw"
        priority={priority}
        unoptimized={needsUnoptimized(desktopImage.url)}
        className={`object-cover ${mobileImage ? "hidden md:block" : ""}`}
      />
      {mobileImage ? (
        <Image
          src={mobileImage.url}
          alt={mobileImage.alt}
          fill
          sizes="100vw"
          priority={priority}
          unoptimized={needsUnoptimized(mobileImage.url)}
          className="object-cover md:hidden"
        />
      ) : null}

      {/* Contrast overlay keeps text readable on any image */}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-brand-900/95 via-brand-900/75 to-brand-900/30" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-900/70 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 pb-16 md:px-16 lg:px-20">
        <div className="max-w-2xl">
          {slide.subtitle ? <p className="text-base font-medium text-accent sm:text-lg">{slide.subtitle}</p> : null}
          <h2 className="mt-3 font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">{slide.title}</h2>
          {slide.description ? <p className="mt-5 max-w-xl text-lg text-white/90 sm:text-xl">{slide.description}</p> : null}
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={primaryCta.href}
              className="inline-flex items-center rounded-full bg-leaf-600 px-7 py-3.5 text-base font-semibold text-white hover:bg-leaf-700"
            >
              {primaryCta.label}
            </Link>
            {secondaryCta ? (
              <Link
                href={secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/80 px-7 py-3 text-base font-semibold text-white hover:bg-white/10"
              >
                {secondaryCta.label}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            ) : null}
          </div>
        </div>
      </div>

      {isPlaceholder ? (
        <p className="absolute bottom-14 right-6 z-10 max-w-xs text-right text-xs text-white/70 lg:right-8">
          Sample illustration. Replace with an approved photograph.
        </p>
      ) : null}
    </div>
  );
}
