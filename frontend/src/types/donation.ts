export interface DonationFormValues {
  donorName: string;
  mobile: string;
  email: string;
  /** Amount in whole rupees. */
  amount: number;
  purpose: string;
}

export interface CreateDonationRequest {
  donorName?: string;
  mobile?: string;
  email?: string;
  amount: number;
  currency: "INR";
  purpose?: string;
  method: "UPI";
}

/**
 * Payment status values the frontend may display.
 * Anything other than SUCCESS/FAILED/PENDING must come from the backend —
 * the frontend never marks a payment as successful on its own.
 */
export type DonationStatus = "CREATED" | "PENDING" | "SUCCESS" | "FAILED" | "CANCELLED";

export interface CreateDonationResponse {
  id: string;
  status: DonationStatus;
  /** UPI intent link (upi://pay?...) supplied by the backend / payment provider. */
  upiLink?: string;
}

export interface DonationStatusResponse {
  id: string;
  status: DonationStatus;
  /** Present only when the backend has verified the payment. */
  verifiedAt?: string;
}

export type PaymentConfigState = { ready: true; upiId: string; payeeName: string } | { ready: false; reason: string };
