/**
 * WhatsApp Click-to-Chat helpers.
 *
 * Nothing here sends a message. `buildWhatsAppUrl` only produces a https://wa.me link that opens WhatsApp with the
 * text pre-filled; the visitor still has to press Send inside WhatsApp.
 */

export const WHATSAPP_MAX_MESSAGE_LENGTH = 1000;

const MIN_DIGITS = 8;
const MAX_DIGITS = 15; // E.164 maximum

export type WhatsAppNumberResult = { ok: true; number: string } | { ok: false; reason: "missing" | "invalid" };

/**
 * Turns the configured value (NEXT_PUBLIC_WHATSAPP_NUMBER) into the digits-only international format wa.me needs.
 *
 * Only formatting characters are stripped (spaces, hyphens, dots, brackets, a leading "+" or "00"). The country code is
 * never guessed: a bare 10-digit Indian number is rejected so the trust adds "91" instead of getting a dead link.
 */
export function parseWhatsAppNumber(raw: string | null | undefined): WhatsAppNumberResult {
  const trimmed = raw?.trim();
  if (!trimmed) return { ok: false, reason: "missing" };

  if (!/^\+?[\d\s\-().]+$/.test(trimmed)) return { ok: false, reason: "invalid" };

  const hasPlus = trimmed.startsWith("+");
  let digits = trimmed.replace(/\D/g, "");
  // "00" is the international call prefix used instead of "+" (e.g. 0091...).
  if (!hasPlus && digits.startsWith("00")) digits = digits.slice(2);

  if (digits.length < MIN_DIGITS || digits.length > MAX_DIGITS) return { ok: false, reason: "invalid" };
  // A 10-digit number with no country code is the classic mistake for India (e.g. 9876543210).
  if (digits.length === 10 && !hasPlus) return { ok: false, reason: "invalid" };
  if (digits.startsWith("0")) return { ok: false, reason: "invalid" };

  return { ok: true, number: digits };
}

/** True when the message has visible content once whitespace is removed. */
export function isMessageValid(message: string): boolean {
  return message.trim().length > 0;
}

/** https://wa.me/{number}?text={url-encoded message}. Throws on an invalid number so a broken link is never produced. */
export function buildWhatsAppUrl(number: string, message: string): string {
  if (!/^[1-9]\d{7,14}$/.test(number)) {
    throw new Error("WhatsApp number must be digits only in international format.");
  }
  const text = message.trim().slice(0, WHATSAPP_MAX_MESSAGE_LENGTH);
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export interface QuickReply {
  id: "donate" | "contact" | "assistance" | "gallery" | "other";
  emoji: string;
  label: string;
  message: string;
}

const trustName = "Imdadiya Baitul-Maal Trust";

export const quickReplies: readonly QuickReply[] = [
  {
    id: "donate",
    emoji: "💚",
    label: "I want to donate",
    message: `Assalamu Alaikum,\nI would like to know how I can donate to ${trustName}.`,
  },
  {
    id: "contact",
    emoji: "📞",
    label: "Contact the Trust",
    message: `Assalamu Alaikum,\nI would like to get in touch with ${trustName}. Please let me know how I can contact the trust.`,
  },
  {
    id: "assistance",
    emoji: "🤝",
    label: "I need assistance",
    message: `Assalamu Alaikum,\nI need assistance. I would like to know how ${trustName} can help.`,
  },
  {
    id: "gallery",
    emoji: "📸",
    label: "Gallery enquiries",
    message: `Assalamu Alaikum,\nI have an enquiry about the photos and activities shown in the gallery of ${trustName}.`,
  },
  {
    id: "other",
    emoji: "💬",
    label: "Other enquiries",
    message: `Assalamu Alaikum,\nI have an enquiry for ${trustName}.`,
  },
];

export const welcomeMessage = {
  greeting: "Assalamu Alaikum!",
  lines: [`Welcome to ${trustName}.`, "Thank you for contacting us.", "How can we help you today?"],
} as const;
