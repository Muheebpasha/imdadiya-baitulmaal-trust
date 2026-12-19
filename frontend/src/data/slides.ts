import type { Slide } from "@/types/slider";

/**
 * Sample slides. Text reuses the site's existing hero copy and links only to
 * pages that exist. Images are the generated placeholder artwork, flagged so
 * the UI says so. Replace with approved content via the admin dashboard once
 * the backend is connected.
 */
const SEED_DATE = "2026-12-19T00:00:00.000Z";
const trust = "Imdadiya Baitul-Maal Trust";

export const seedSlides: Slide[] = [
  {
    id: "slide-welcome",
    title: "Together, We Can Make a Difference",
    subtitle: `${trust}, Reg No: BK-4-700-2025-26`,
    description: "Supporting communities through compassion, generosity, and collective responsibility.",
    desktopImage: { url: "/images/hero/hero.svg", alt: "Sample hero illustration", isPlaceholder: true },
    primaryCta: { label: "Donate Now", href: "/donate" },
    secondaryCta: { label: "Learn More", href: "/about-us" },
    order: 1,
    active: true,
    status: "published",
    createdAt: SEED_DATE,
    updatedAt: SEED_DATE,
  },
  {
    id: "slide-about",
    title: "Who we are",
    subtitle: trust,
    description: "Read about the trust, its purpose and the people behind it.",
    desktopImage: { url: "/images/about/about.svg", alt: "Sample illustration for the about page", isPlaceholder: true },
    primaryCta: { label: "About Us", href: "/about-us" },
    secondaryCta: { label: "Meet the Team", href: "/team" },
    order: 2,
    active: true,
    status: "published",
    createdAt: SEED_DATE,
    updatedAt: SEED_DATE,
  },
  {
    id: "slide-gallery",
    title: "See our work",
    subtitle: trust,
    description: "Browse photographs from the trust's activities and events.",
    desktopImage: { url: "/images/gallery/relief-distribution.svg", alt: "Sample illustration of a distribution activity", isPlaceholder: true },
    primaryCta: { label: "View Gallery", href: "/gallery" },
    order: 3,
    active: true,
    status: "published",
    createdAt: SEED_DATE,
    updatedAt: SEED_DATE,
  },
  {
    id: "slide-donate",
    title: "Support the trust",
    subtitle: trust,
    description: "Contribute through the trust's donation page.",
    desktopImage: { url: "/images/gallery/welfare-drive.svg", alt: "Sample illustration of a welfare drive", isPlaceholder: true },
    primaryCta: { label: "Donate Now", href: "/donate" },
    order: 4,
    active: true,
    status: "published",
    createdAt: SEED_DATE,
    updatedAt: SEED_DATE,
  },
];

/** Existing sample artwork the admin form can pick from. */
export const sampleImages: Array<{ label: string; url: string }> = [
  { label: "Hero artwork", url: "/images/hero/hero.svg" },
  { label: "About artwork", url: "/images/about/about.svg" },
  { label: "Community gathering", url: "/images/gallery/community-gathering.svg" },
  { label: "Education support", url: "/images/gallery/education-support.svg" },
  { label: "Festival event", url: "/images/gallery/festival-event.svg" },
  { label: "Health camp", url: "/images/gallery/health-camp.svg" },
  { label: "Meeting", url: "/images/gallery/meeting.svg" },
  { label: "Relief distribution", url: "/images/gallery/relief-distribution.svg" },
  { label: "Volunteers", url: "/images/gallery/volunteers.svg" },
  { label: "Welfare drive", url: "/images/gallery/welfare-drive.svg" },
  { label: "Workshop", url: "/images/gallery/workshop.svg" },
];
