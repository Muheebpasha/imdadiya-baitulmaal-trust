import type { Metadata } from "next";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ContactPreview } from "@/components/home/ContactPreview";
import { DonationCTA } from "@/components/home/DonationCTA";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { HeroSection } from "@/components/home/HeroSection";
import { HeroSlider } from "@/components/home/HeroSlider";
import { InitiativesSection } from "@/components/home/InitiativesSection";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { getActiveSlides } from "@/services/sliderService";

export const metadata: Metadata = buildMetadata({
  title: `${siteConfig.name} | ${siteConfig.tagline}`,
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
});

export default async function HomePage() {
  // Falls back to the original hero when there are no active slides or loading fails.
  const slides = await getActiveSlides().catch(() => []);

  return (
    <>
      {slides.length > 0 ? <HeroSlider slides={slides} /> : <HeroSection />}
      <AboutPreview />
      <InitiativesSection />
      <GalleryPreview />
      <DonationCTA />
      <ContactPreview />
    </>
  );
}
