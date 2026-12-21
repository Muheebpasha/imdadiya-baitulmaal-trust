/**
 * Central, environment-driven site configuration.
 *
 * Anything the trust has not yet confirmed (address, phone, email, social
 * profiles, UPI ID, map location) is read from environment variables and is
 * `null` when unset. UI components must render a clearly labelled placeholder
 * for `null` values — never an invented value.
 */

import { parseWhatsAppNumber, type WhatsAppNumberResult } from "@/lib/whatsapp";

const clean = (value: string | undefined): string | null => {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
};

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  id: "facebook" | "instagram" | "youtube" | "x" | "whatsapp";
  label: string;
  href: string;
}

const socialCandidates: Array<{ id: SocialLink["id"]; label: string; href: string | null }> = [
  { id: "facebook", label: "Facebook", href: clean(process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK) },
  { id: "instagram", label: "Instagram", href: clean(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM) },
  { id: "youtube", label: "YouTube", href: clean(process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE) },
  { id: "x", label: "X (Twitter)", href: clean(process.env.NEXT_PUBLIC_SOCIAL_X) },
  { id: "whatsapp", label: "WhatsApp", href: clean(process.env.NEXT_PUBLIC_SOCIAL_WHATSAPP) },
];

export const siteConfig = {
  name: "Imdadiya Baitul-Maal Trust",
  shortName: "IBM Trust",
  registrationNumber: "BK-4-700-2025-26",
  tagline: "Community Welfare",
  description:
    "Discover Imdadiya Baitul-Maal Trust, our mission, community initiatives, team and opportunities to contribute.",
  locale: "en_IN",

  /** Production origin, e.g. https://example.org (no trailing slash). */
  url: (clean(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3000").replace(/\/+$/, ""),
  /** True only when NEXT_PUBLIC_SITE_URL points at a non-local origin. */
  isProductionUrl: (() => {
    const url = clean(process.env.NEXT_PUBLIC_SITE_URL);
    return Boolean(url && !/localhost|127\.0\.0\.1/.test(url));
  })(),

  /**
   * Logo. Replace public/images/logo/logo.svg with the trust's ORIGINAL logo
   * file (unmodified) and update `src` / dimensions here if the format differs.
   * The file currently shipped is a neutral stand-in, not the trust's logo.
   */
  logo: {
    src: "/images/logo/logo.svg",
    alt: "Imdadiya Baitul-Maal Trust logo",
    width: 160,
    height: 160,
    isPlaceholder: true,
  },

  api: {
    baseUrl: (clean(process.env.NEXT_PUBLIC_API_BASE_URL) ?? "http://localhost:8080/api/v1").replace(/\/+$/, ""),
    /** When false (default) services return local mock data / demo responses. */
    enabled: process.env.NEXT_PUBLIC_API_ENABLED === "true",
  },

  contact: {
    email: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    phone: clean(process.env.NEXT_PUBLIC_CONTACT_PHONE),
    address: clean(process.env.NEXT_PUBLIC_CONTACT_ADDRESS),
    /** A Google Maps *embed* URL (https://www.google.com/maps/embed?pb=...). */
    mapEmbedUrl: clean(process.env.NEXT_PUBLIC_MAP_EMBED_URL),
    /** Link that opens the location in Google Maps. */
    mapLinkUrl: clean(process.env.NEXT_PUBLIC_MAP_LINK_URL),
  },

  /**
   * WhatsApp Click-to-Chat. Set NEXT_PUBLIC_WHATSAPP_NUMBER to the trust's official number in international format with
   * digits only (India: 91 + 10-digit number). Never hardcode or guess it. When unset or malformed the chat widget shows
   * a friendly notice instead of opening a broken link.
   */
  whatsapp: {
    number: parseWhatsAppNumber(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) satisfies WhatsAppNumberResult,
  },

  social: socialCandidates.filter((s): s is SocialLink => s.href !== null),

  payment: {
    /** Never hardcode a UPI ID. Provide it via NEXT_PUBLIC_UPI_ID once confirmed by the trust. */
    upiId: clean(process.env.NEXT_PUBLIC_UPI_ID),
    payeeName: clean(process.env.NEXT_PUBLIC_UPI_PAYEE_NAME) ?? "Imdadiya Baitul-Maal Trust",
    currency: "INR",
    minAmount: 1,
    maxAmount: 100000,
    presetAmounts: [100, 500, 1000, 2000],
  },
} as const;

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "/gallery" },
  { label: "Team", href: "/team" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
];

export const payNowItem: NavItem = { label: "Pay Now", href: "/donate" };

export const placeholderText = {
  notConfigured: "Not yet configured",
};
