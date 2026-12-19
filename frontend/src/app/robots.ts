import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * Crawling is allowed only when NEXT_PUBLIC_SITE_URL points at a real (non-local) origin.
 * Local/dev/staging builds without a production URL disallow all crawlers.
 */
export default function robots(): MetadataRoute.Robots {
  if (!siteConfig.isProductionUrl) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
