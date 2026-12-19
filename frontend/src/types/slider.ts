export type PublishStatus = "draft" | "published";

export interface ImageRef {
  url: string;
  /** Describes the image for screen readers. Required. */
  alt: string;
  /** True for generated sample artwork that must be replaced by an approved photograph. */
  isPlaceholder?: boolean;
}

export interface Cta {
  label: string;
  href: string;
}

export interface Slide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  desktopImage: ImageRef;
  mobileImage?: ImageRef;
  primaryCta: Cta;
  secondaryCta?: Cta;
  order: number;
  active: boolean;
  status: PublishStatus;
  createdAt: string;
  updatedAt: string;
}

/** What the admin form submits (server assigns id, order and dates). */
export type SlideInput = Omit<Slide, "id" | "order" | "createdAt" | "updatedAt">;
