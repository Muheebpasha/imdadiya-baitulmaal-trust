import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { ContactForm } from "@/components/contact/ContactForm";
import { DonationAmount, type AmountChoice } from "@/components/donation/DonationAmount";
import { DonationForm } from "@/components/donation/DonationForm";
import { Navbar } from "@/components/layout/Navbar";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { galleryImages } from "@/data/gallery";

vi.mock("next/navigation", () => ({ usePathname: () => "/gallery" }));
vi.mock("next/image", () => ({
  default: (props: React.ImgHTMLAttributes<HTMLImageElement> & { priority?: boolean }) => {
    const { priority, ...rest } = props;
    void priority;
    // eslint-disable-next-line @next/next/no-img-element
    return <img alt="" {...rest} />;
  },
}));

describe("ContactForm", () => {
  it("shows accessible errors for an empty submission", async () => {
    render(<ContactForm />);
    await userEvent.click(screen.getByRole("button", { name: /send message/i }));
    expect(await screen.findByText(/enter your full name/i)).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /full name/i })).toHaveAttribute("aria-invalid", "true");
  });

  it("reports demo mode instead of claiming delivery", async () => {
    render(<ContactForm />);
    const u = userEvent.setup();
    await u.type(screen.getByRole("textbox", { name: /full name/i }), "Test User");
    await u.type(screen.getByRole("textbox", { name: /email address/i }), "test@example.org");
    await u.type(screen.getByRole("textbox", { name: /phone number/i }), "9876543210");
    await u.type(screen.getByRole("textbox", { name: /subject/i }), "Hello there");
    await u.type(screen.getByRole("textbox", { name: /^message/i }), "A valid test message.");
    await u.click(screen.getByRole("button", { name: /send message/i }));
    await waitFor(() => expect(screen.getByText(/has not been sent/i)).toBeInTheDocument(), { timeout: 3000 });
  });
});

describe("DonationAmount", () => {
  function Harness() {
    const [choice, setChoice] = useState<AmountChoice | null>(500);
    const [custom, setCustom] = useState("");
    return (
      <DonationAmount choice={choice} customValue={custom} onChoiceChange={setChoice} onCustomChange={setCustom} />
    );
  }

  it("offers presets and reveals a custom input", async () => {
    render(<Harness />);
    expect(screen.getByLabelText("₹100")).toBeInTheDocument();
    expect(screen.getByLabelText("₹2,000")).toBeInTheDocument();
    expect(screen.queryByRole("spinbutton")).not.toBeInTheDocument();
    await userEvent.click(screen.getByLabelText("Custom Amount"));
    expect(screen.getByRole("spinbutton")).toBeInTheDocument();
  });
});

describe("DonationForm", () => {
  it("disables Pay Now and explains configuration when no UPI ID is set", () => {
    render(<DonationForm />);
    expect(screen.getByText(/configuration required/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /pay now/i })).toBeDisabled();
  });
});

describe("Navbar", () => {
  it("toggles the mobile menu and marks the active link", async () => {
    render(<Navbar />);
    const toggle = screen.getByRole("button", { name: /open menu/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(toggle);
    expect(screen.getByRole("button", { name: /close menu/i })).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: /open menu/i })).toHaveAttribute("aria-expanded", "false");
    expect(screen.getAllByRole("link", { name: "Gallery" })[0]).toHaveAttribute("aria-current", "page");
  });
});

describe("GalleryGrid", () => {
  it("filters by category and shows an empty state", async () => {
    render(<GalleryGrid images={galleryImages.filter((i) => i.category !== "other-activities")} />);
    await userEvent.click(screen.getByRole("button", { name: "Programmes" }));
    expect(screen.getByText(/showing 3 photos/i)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Other Activities" }));
    expect(screen.getByText(/no photos in this category yet/i)).toBeInTheDocument();
  });
});
