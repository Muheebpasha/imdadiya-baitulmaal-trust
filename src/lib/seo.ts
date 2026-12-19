import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${normalized === "/" ? "" : normalized}`;
}

interface PageMetaInput {
  /** Page title. The root layout's template appends the site name. */
  title: string;
  description: string;
  /** Path starting with "/" used for the canonical URL. */
  path: string;
  /** Optional absolute-or-root-relative image for social cards. */
  image?: string;
  noIndex?: boolean;
  /** Use the exact title without the template suffix. */
  absoluteTitle?: boolean;
}

export function buildMetadata({ title, description, path, image, noIndex, absoluteTitle }: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  const images = image ? [{ url: image, alt: siteConfig.name }] : undefined;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type: "website",
      url,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      locale: siteConfig.locale,
      images,
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title: fullTitle,
      description,
      images: images?.map((i) => i.url),
    },
  };
}

type JsonLd = Record<string, unknown>;

/**
 * Organisation schema built ONLY from confirmed data. Address, phone, email and
 * sameAs are included solely when configured — nothing is invented.
 */
export function organizationJsonLd(): JsonLd {
  const { contact, social } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "NGO",
    "@id": `${absoluteUrl("/")}#organization`,
    name: siteConfig.name,
    url: absoluteUrl("/"),
    description: siteConfig.description,
    logo: absoluteUrl(siteConfig.logo.src),
    identifier: {
      "@type": "PropertyValue",
      name: "Trust registration number",
      value: siteConfig.registrationNumber,
    },
    ...(contact.email ? { email: contact.email } : {}),
    ...(contact.phone ? { telephone: contact.phone } : {}),
    ...(contact.address ? { address: { "@type": "PostalAddress", streetAddress: contact.address } } : {}),
    ...(social.length ? { sameAs: social.map((s) => s.href) } : {}),
  };
}

export function websiteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${absoluteUrl("/")}#website`,
    url: absoluteUrl("/"),
    name: siteConfig.name,
    publisher: { "@id": `${absoluteUrl("/")}#organization` },
    inLanguage: "en-IN",
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function webPageJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": opts.type ?? "WebPage",
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    isPartOf: { "@id": `${absoluteUrl("/")}#website` },
    about: { "@id": `${absoluteUrl("/")}#organization` },
  };
}

/** Serialises JSON-LD safely for embedding in a <script> tag. */
export function serializeJsonLd(data: JsonLd | JsonLd[]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
