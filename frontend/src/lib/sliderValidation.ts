import { z } from "zod";
import type { PublishStatus, SlideInput } from "@/types/slider";

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

/** Internal path (/donate) or https link. Rejects javascript:, data:, protocol-relative and http. */
export function isSafeHref(value: string): boolean {
  return /^\/(?!\/)[A-Za-z0-9\-._~/?#=&%]*$/.test(value) || /^https:\/\/[^\s<>"']+$/i.test(value);
}

function isSafeImageUrl(value: string): boolean {
  return /^\/(?!\/)[^\s]*$/.test(value) || /^blob:/.test(value) || /^https:\/\/[^\s<>"']+$/i.test(value);
}

export function validateImageFile(file: { type: string; size: number }): string | null {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) return "Use a JPG, PNG or WebP image.";
  if (file.size > MAX_IMAGE_BYTES) return `The image must be ${MAX_IMAGE_BYTES / 1024 / 1024} MB or smaller.`;
  return null;
}

export interface SlideFormValues {
  title: string;
  subtitle: string;
  description: string;
  desktopUrl: string;
  desktopAlt: string;
  mobileUrl: string;
  mobileAlt: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  active: boolean;
  status: PublishStatus;
}

const schema = z
  .object({
    title: z.string().trim().min(1, "Enter a heading.").max(80, "Use 80 characters or fewer."),
    subtitle: z.string().trim().max(100, "Use 100 characters or fewer."),
    description: z.string().trim().max(220, "Use 220 characters or fewer."),
    desktopUrl: z.string().trim().min(1, "Choose or upload an image.").refine(isSafeImageUrl, "This image address is not allowed."),
    desktopAlt: z.string().trim().min(1, "Describe the image for screen readers.").max(160, "Use 160 characters or fewer."),
    mobileUrl: z.string().trim(),
    mobileAlt: z.string().trim().max(160, "Use 160 characters or fewer."),
    primaryLabel: z.string().trim().min(1, "Enter the button text.").max(30, "Use 30 characters or fewer."),
    primaryHref: z.string().trim().min(1, "Enter where the button goes.").refine(isSafeHref, "Use a page path like /donate or a full https:// link."),
    secondaryLabel: z.string().trim().max(30, "Use 30 characters or fewer."),
    secondaryHref: z.string().trim(),
    active: z.boolean(),
    status: z.enum(["draft", "published"]),
  })
  .superRefine((v, ctx) => {
    const add = (path: string, message: string) => ctx.addIssue({ code: "custom", path: [path], message });
    if (v.mobileUrl && !isSafeImageUrl(v.mobileUrl)) add("mobileUrl", "This image address is not allowed.");
    if (v.mobileUrl && !v.mobileAlt) add("mobileAlt", "Describe the mobile image for screen readers.");
    if (v.secondaryLabel && !v.secondaryHref) add("secondaryHref", "Enter where the second button goes.");
    if (v.secondaryHref && !v.secondaryLabel) add("secondaryLabel", "Enter the second button text.");
    if (v.secondaryHref && !isSafeHref(v.secondaryHref)) add("secondaryHref", "Use a page path like /about-us or a full https:// link.");
  });

export type SlideFormErrors = Partial<Record<keyof SlideFormValues, string>>;

export function validateSlideForm(
  values: SlideFormValues,
  options: { desktopIsPlaceholder?: boolean; mobileIsPlaceholder?: boolean } = {},
): { errors: SlideFormErrors; data?: SlideInput } {
  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const errors: SlideFormErrors = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof SlideFormValues;
      if (!errors[key]) errors[key] = issue.message;
    }
    return { errors };
  }
  const v = parsed.data;
  return {
    errors: {},
    data: {
      title: v.title,
      subtitle: v.subtitle,
      description: v.description,
      desktopImage: { url: v.desktopUrl, alt: v.desktopAlt, isPlaceholder: options.desktopIsPlaceholder },
      mobileImage: v.mobileUrl ? { url: v.mobileUrl, alt: v.mobileAlt, isPlaceholder: options.mobileIsPlaceholder } : undefined,
      primaryCta: { label: v.primaryLabel, href: v.primaryHref },
      secondaryCta: v.secondaryLabel ? { label: v.secondaryLabel, href: v.secondaryHref } : undefined,
      active: v.active,
      status: v.status,
    },
  };
}
