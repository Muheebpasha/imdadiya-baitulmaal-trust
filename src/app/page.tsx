import type { Metadata } from "next";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ContactPreview } from "@/components/home/ContactPreview";
import { DonationCTA } from "@/components/home/DonationCTA";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { HeroSection } from "@/components/home/HeroSection";
import { InitiativesSection } from "@/components/home/InitiativesSection";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `${siteConfig.name} | ${siteConfig.tagline}`,
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <InitiativesSection />
      <GalleryPreview />
      <DonationCTA />
      <ContactPreview />
    </>
  );
}
