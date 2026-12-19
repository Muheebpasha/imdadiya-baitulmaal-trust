import { describe, expect, it } from "vitest";
import { seedSlides } from "../data/slides";
import { isSafeHref, validateImageFile, validateSlideForm, type SlideFormValues } from "../lib/sliderValidation";
import { getActiveSlides, isLive } from "../services/sliderService";

const valid: SlideFormValues = {
  title: "Support the trust",
  subtitle: "",
  description: "",
  desktopUrl: "/images/hero/hero.svg",
  desktopAlt: "Sample artwork",
  mobileUrl: "",
  mobileAlt: "",
  primaryLabel: "Donate Now",
  primaryHref: "/donate",
  secondaryLabel: "",
  secondaryHref: "",
  active: true,
  status: "published",
};

describe("isSafeHref", () => {
  it("accepts internal paths and https links", () => {
    expect(isSafeHref("/donate")).toBe(true);
    expect(isSafeHref("https://example.org/page")).toBe(true);
  });
  it("rejects unsafe destinations", () => {
    expect(isSafeHref("javascript:alert(1)")).toBe(false);
    expect(isSafeHref("data:text/html,x")).toBe(false);
    expect(isSafeHref("//evil.example")).toBe(false);
    expect(isSafeHref("http://example.org")).toBe(false);
    expect(isSafeHref("donate")).toBe(false);
  });
});

describe("validateImageFile", () => {
  it("accepts small JPG/PNG/WebP files", () => {
    expect(validateImageFile({ type: "image/webp", size: 1000 })).toBeNull();
  });
  it("rejects other formats and large files", () => {
    expect(validateImageFile({ type: "image/gif", size: 1000 })).toMatch(/JPG, PNG or WebP/);
    expect(validateImageFile({ type: "image/png", size: 6 * 1024 * 1024 })).toMatch(/5 MB/);
  });
});

describe("validateSlideForm", () => {
  it("accepts a valid form and builds the input", () => {
    const { errors, data } = validateSlideForm(valid);
    expect(errors).toEqual({});
    expect(data?.primaryCta).toEqual({ label: "Donate Now", href: "/donate" });
    expect(data?.secondaryCta).toBeUndefined();
  });
  it("requires heading, image, alt text and a safe button link", () => {
    const { errors } = validateSlideForm({ ...valid, title: "", desktopUrl: "", desktopAlt: "", primaryHref: "javascript:x" });
    expect(Object.keys(errors).sort()).toEqual(["desktopAlt", "desktopUrl", "primaryHref", "title"]);
  });
  it("requires both parts of the second button", () => {
    expect(validateSlideForm({ ...valid, secondaryLabel: "More" }).errors.secondaryHref).toBeTruthy();
    expect(validateSlideForm({ ...valid, secondaryHref: "/team" }).errors.secondaryLabel).toBeTruthy();
  });
  it("requires alt text for a mobile image", () => {
    expect(validateSlideForm({ ...valid, mobileUrl: "/images/hero/hero.svg" }).errors.mobileAlt).toBeTruthy();
  });
});

describe("getActiveSlides (demo mode)", () => {
  it("returns only live slides, in order", async () => {
    const slides = await getActiveSlides();
    expect(slides.length).toBeGreaterThan(0);
    expect(slides.every(isLive)).toBe(true);
    expect(slides.map((s) => s.order)).toEqual([...slides.map((s) => s.order)].sort((a, b) => a - b));
  });
  it("ships sample slides that link only to existing pages", () => {
    const pages = ["/", "/gallery", "/team", "/about-us", "/contact-us", "/donate"];
    for (const s of seedSlides) {
      expect(pages).toContain(s.primaryCta.href);
      if (s.secondaryCta) expect(pages).toContain(s.secondaryCta.href);
    }
  });
});
