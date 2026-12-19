import { describe, expect, it } from "vitest";
import { buildUpiLink, getPaymentConfig, isValidUpiId } from "@/lib/upi";
import { absoluteUrl, breadcrumbJsonLd, buildMetadata, serializeJsonLd } from "@/lib/seo";
import { formatINR, isActivePath } from "@/lib/utils";

describe("upi helpers", () => {
  it("reports not-ready when no UPI ID is configured", () => {
    const state = getPaymentConfig(null, "Trust");
    expect(state.ready).toBe(false);
  });

  it("validates UPI id format", () => {
    expect(isValidUpiId("name@bank")).toBe(true);
    expect(isValidUpiId("not-a-upi-id")).toBe(false);
    expect(isValidUpiId(null)).toBe(false);
  });

  it("builds a upi:// link with amount and currency", () => {
    const link = buildUpiLink({ upiId: "test@bank", payeeName: "Test Trust", amount: 500, note: "Donation" });
    expect(link.startsWith("upi://pay?")).toBe(true);
    const params = new URL(link.replace("upi://", "https://x/")).searchParams;
    expect(params.get("pa")).toBe("test@bank");
    expect(params.get("am")).toBe("500.00");
    expect(params.get("cu")).toBe("INR");
  });
});

describe("seo helpers", () => {
  it("builds absolute URLs without trailing slashes", () => {
    expect(absoluteUrl("/gallery")).toMatch(/\/gallery$/);
    expect(absoluteUrl("/")).not.toMatch(/\/$/);
  });

  it("sets canonical, openGraph and twitter metadata", () => {
    const meta = buildMetadata({ title: "Gallery", description: "d", path: "/gallery" });
    expect(meta.alternates?.canonical).toMatch(/\/gallery$/);
    expect(meta.openGraph?.title).toContain("Gallery");
    expect(meta.twitter).toBeDefined();
  });

  it("creates ordered breadcrumb JSON-LD and escapes < in script output", () => {
    const ld = breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Team", path: "/team" },
    ]);
    expect((ld.itemListElement as Array<{ position: number }>).map((i) => i.position)).toEqual([1, 2]);
    expect(serializeJsonLd({ a: "</script>" })).not.toContain("</script>");
  });
});

describe("utils", () => {
  it("formats rupees", () => {
    expect(formatINR(1000)).toContain("1,000");
  });
  it("detects active paths", () => {
    expect(isActivePath("/", "/")).toBe(true);
    expect(isActivePath("/gallery", "/")).toBe(false);
    expect(isActivePath("/gallery", "/gallery")).toBe(true);
  });
});
