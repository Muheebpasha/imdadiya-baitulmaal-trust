import Image from "next/image";
import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  size?: number;
  priority?: boolean;
  className?: string;
}

/** Renders the configured logo file unmodified (see siteConfig.logo). */
export function BrandLogo({ size = 48, priority = false, className }: BrandLogoProps) {
  const { src, alt } = siteConfig.logo;
  return <Image src={src} alt={alt} width={size} height={size} priority={priority} className={className} />;
}
