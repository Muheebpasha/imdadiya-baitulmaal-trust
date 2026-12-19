"use client";

import { LoaderCircle, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { formatINR } from "@/lib/utils";

interface PaymentButtonProps {
  amount: number | null;
  disabled?: boolean;
  loading?: boolean;
}

/** Submit button for the donation form ("Pay Now" via Google Pay / UPI). */
export function PaymentButton({ amount, disabled, loading }: PaymentButtonProps) {
  return (
    <Button type="submit" variant="pay" size="lg" disabled={disabled || loading} aria-busy={loading} className="w-full">
      {loading ? (
        <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" />
      ) : (
        <Smartphone className="h-5 w-5" aria-hidden="true" />
      )}
      {loading ? "Preparing payment…" : amount ? `Pay Now — ${formatINR(amount)}` : "Pay Now"}
    </Button>
  );
}
