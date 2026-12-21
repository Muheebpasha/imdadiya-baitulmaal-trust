import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { WhatsAppWidget } from "@/components/whatsapp/WhatsAppWidget";
import {
  buildWhatsAppUrl,
  isMessageValid,
  parseWhatsAppNumber,
  quickReplies,
  type WhatsAppNumberResult,
} from "@/lib/whatsapp";

let pathname = "/";
vi.mock("next/navigation", () => ({ usePathname: () => pathname }));
vi.mock("next/image", () => ({
  default: (props: React.ImgHTMLAttributes<HTMLImageElement> & { priority?: boolean }) => {
    const { priority, ...rest } = props;
    void priority;
    // eslint-disable-next-line @next/next/no-img-element
    return <img alt="" {...rest} />;
  },
}));

afterEach(() => {
  pathname = "/";
  vi.restoreAllMocks();
});

describe("parseWhatsAppNumber", () => {
  it("accepts international numbers and strips formatting only", () => {
    expect(parseWhatsAppNumber("919876543210")).toEqual({ ok: true, number: "919876543210" });
    expect(parseWhatsAppNumber("+91 98765-43210")).toEqual({ ok: true, number: "919876543210" });
    expect(parseWhatsAppNumber("0091 98765 43210")).toEqual({ ok: true, number: "919876543210" });
  });

  it("reports missing values", () => {
    expect(parseWhatsAppNumber(undefined)).toEqual({ ok: false, reason: "missing" });
    expect(parseWhatsAppNumber("   ")).toEqual({ ok: false, reason: "missing" });
  });

  it("rejects values that would produce a broken link, without guessing a country code", () => {
    expect(parseWhatsAppNumber("9876543210")).toEqual({ ok: false, reason: "invalid" });
    expect(parseWhatsAppNumber("91abc")).toEqual({ ok: false, reason: "invalid" });
    expect(parseWhatsAppNumber("12345")).toEqual({ ok: false, reason: "invalid" });
    expect(parseWhatsAppNumber("1234567890123456")).toEqual({ ok: false, reason: "invalid" });
    expect(parseWhatsAppNumber("https://wa.me/919876543210")).toEqual({ ok: false, reason: "invalid" });
  });
});

describe("buildWhatsAppUrl", () => {
  it("URL-encodes the message after the digits-only number", () => {
    const url = buildWhatsAppUrl("919876543210", "Assalamu Alaikum,\nI'd like to donate & help?");
    expect(url).toBe(
      "https://wa.me/919876543210?text=Assalamu%20Alaikum%2C%0AI'd%20like%20to%20donate%20%26%20help%3F",
    );
  });

  it("refuses a malformed number", () => {
    expect(() => buildWhatsAppUrl("+91 98765", "Hi")).toThrow();
  });

  it("ignores whitespace-only messages when validating", () => {
    expect(isMessageValid("  \n ")).toBe(false);
    expect(isMessageValid(" Hi ")).toBe(true);
  });
});

const configured: WhatsAppNumberResult = { ok: true, number: "919876543210" };
const notConfigured: WhatsAppNumberResult = { ok: false, reason: "missing" };

describe("WhatsAppWidget", () => {
  it("renders an accessible floating button and opens the popup", async () => {
    render(<WhatsAppWidget number={configured} />);
    const trigger = screen.getByRole("button", { name: /chat with us on whatsapp/i });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await userEvent.click(trigger);
    const dialog = await screen.findByRole("dialog", { name: /imdadiya baitul-maal trust/i });
    expect(dialog).toBeInTheDocument();
    expect(screen.getAllByText(/how can we help you/i)).toHaveLength(2); // header subtitle + welcome message
    expect(screen.getByText(/assalamu alaikum!/i)).toBeInTheDocument();
    expect(screen.getAllByRole("button", { pressed: false })).toHaveLength(quickReplies.length);
  });

  it("fills the editable message from a quick reply and lets the visitor change it", async () => {
    const u = userEvent.setup();
    render(<WhatsAppWidget number={configured} />);
    await u.click(screen.getByRole("button", { name: /chat with us on whatsapp/i }));
    await u.click(await screen.findByRole("button", { name: /i want to donate/i }));

    const box = screen.getByRole("textbox", { name: /your message/i });
    expect(box).toHaveValue("Assalamu Alaikum,\nI would like to know how I can donate to Imdadiya Baitul-Maal Trust.");
    expect(screen.getByRole("button", { name: /i want to donate/i })).toHaveAttribute("aria-pressed", "true");

    await u.type(box, " Please share details.");
    expect((box as HTMLTextAreaElement).value).toContain("Please share details.");
    expect(screen.getByRole("button", { name: /i want to donate/i })).toHaveAttribute("aria-pressed", "false");
  });

  it("rejects an empty message and does not open WhatsApp", async () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    const u = userEvent.setup();
    render(<WhatsAppWidget number={configured} />);
    await u.click(screen.getByRole("button", { name: /chat with us on whatsapp/i }));
    await u.click(await screen.findByRole("button", { name: /continue to whatsapp/i }));

    expect(await screen.findByRole("alert")).toHaveTextContent(/type a message/i);
    expect(screen.getByRole("textbox", { name: /your message/i })).toHaveAttribute("aria-invalid", "true");
    await u.type(screen.getByRole("textbox", { name: /your message/i }), "   ");
    await u.click(screen.getByRole("button", { name: /continue to whatsapp/i }));
    expect(open).not.toHaveBeenCalled();
  });

  it("opens the configured number with the encoded message and never claims it was sent", async () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    const u = userEvent.setup();
    render(<WhatsAppWidget number={configured} />);
    await u.click(screen.getByRole("button", { name: /chat with us on whatsapp/i }));
    await u.type(await screen.findByRole("textbox", { name: /your message/i }), "Hello & welcome");
    await u.click(screen.getByRole("button", { name: /continue to whatsapp/i }));

    expect(open).toHaveBeenCalledTimes(1);
    expect(open).toHaveBeenCalledWith(
      "https://wa.me/919876543210?text=Hello%20%26%20welcome",
      "_blank",
      "noopener,noreferrer",
    );
    expect(screen.getByText(/not/i, { selector: "strong" })).toBeInTheDocument();
    expect(screen.getByText(/been sent yet/i)).toBeInTheDocument();
    expect(screen.queryByText(/message sent/i)).not.toBeInTheDocument();
  });

  it("shows a friendly notice instead of opening a broken link when no number is configured", async () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    const u = userEvent.setup();
    render(<WhatsAppWidget number={notConfigured} />);
    await u.click(screen.getByRole("button", { name: /chat with us on whatsapp/i }));
    await u.type(await screen.findByRole("textbox", { name: /your message/i }), "Hi");
    await u.click(screen.getByRole("button", { name: /continue to whatsapp/i }));

    expect(await screen.findByRole("alert")).toHaveTextContent(/isn.t set up yet/i);
    expect(screen.getByRole("link", { name: /contact us page/i })).toHaveAttribute("href", "/contact-us");
    expect(open).not.toHaveBeenCalled();
  });

  it("closes with Escape and returns focus to the floating button", async () => {
    const u = userEvent.setup();
    render(<WhatsAppWidget number={configured} />);
    const trigger = screen.getByRole("button", { name: /chat with us on whatsapp/i });
    await u.click(trigger);
    await screen.findByRole("dialog");

    await u.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
  });

  it("closes with the close button and keeps the draft message for next time", async () => {
    const u = userEvent.setup();
    render(<WhatsAppWidget number={configured} />);
    await u.click(screen.getByRole("button", { name: /chat with us on whatsapp/i }));
    await u.type(await screen.findByRole("textbox", { name: /your message/i }), "Draft text");
    const dialog = screen.getByRole("dialog");
    await u.click(within(dialog).getByRole("button", { name: /^close chat$/i }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());

    await u.click(screen.getByRole("button", { name: /chat with us on whatsapp/i }));
    expect(await screen.findByRole("textbox", { name: /your message/i })).toHaveValue("Draft text");
  });

  it("is not shown on admin routes", () => {
    pathname = "/admin/slider";
    const { container } = render(<WhatsAppWidget number={configured} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("hides the button on small screens while a page form field has focus", async () => {
    vi.stubGlobal("matchMedia", (query: string) => ({ matches: true, media: query }));
    render(
      <>
        <input aria-label="Page field" />
        <WhatsAppWidget number={configured} />
      </>,
    );
    const trigger = screen.getByRole("button", { name: /chat with us on whatsapp/i });
    await act(async () => screen.getByLabelText("Page field").focus());
    expect(trigger).not.toBeVisible();
    await act(async () => screen.getByLabelText("Page field").blur());
    expect(trigger).toBeVisible();
    vi.unstubAllGlobals();
  });
});
