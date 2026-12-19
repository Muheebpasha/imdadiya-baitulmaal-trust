import type { PaymentConfigState } from "@/types/donation";

const UPI_ID_PATTERN = /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/;

export function isValidUpiId(value: string | null | undefined): value is string {
  return Boolean(value && UPI_ID_PATTERN.test(value));
}

export function getPaymentConfig(upiId: string | null, payeeName: string): PaymentConfigState {
  if (!upiId) {
    return {
      ready: false,
      reason: "Payment is not configured yet. The trust's UPI ID has not been provided (set NEXT_PUBLIC_UPI_ID).",
    };
  }
  if (!isValidUpiId(upiId)) {
    return { ready: false, reason: "The configured UPI ID is not in a valid format (expected name@bank)." };
  }
  return { ready: true, upiId, payeeName };
}

interface UpiLinkParams {
  upiId: string;
  payeeName: string;
  amount: number;
  note?: string;
}

/**
 * Builds a standard UPI deep link (upi://pay). This only opens the donor's UPI app —
 * the frontend cannot know whether a payment completed. Status must come from the backend.
 */
export function buildUpiLink({ upiId, payeeName, amount, note }: UpiLinkParams): string {
  const params = new URLSearchParams({
    pa: upiId,
    pn: payeeName,
    am: amount.toFixed(2),
    cu: "INR",
  });
  if (note) params.set("tn", note.slice(0, 80));
  return `upi://pay?${params.toString()}`;
}
