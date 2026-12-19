"use client";

import { useId, useState, type FormEvent } from "react";
import { Info, ShieldAlert, TriangleAlert } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { buildUpiLink, getPaymentConfig } from "@/lib/upi";
import { donationFormSchema, fieldErrors } from "@/lib/validations";
import { createDonation, getDonationStatus } from "@/services/donationService";
import type { DonationStatus } from "@/types/donation";
import { DonationAmount, type AmountChoice } from "./DonationAmount";
import { PaymentButton } from "./PaymentButton";
import { Button } from "@/components/ui/Button";

type Errors = Partial<Record<"donorName" | "mobile" | "email" | "amount" | "purpose", string>>;

interface TextFieldProps {
  name: keyof Errors;
  label: string;
  type?: string;
  autoComplete?: string;
  maxLength: number;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

function TextField({ name, label, type = "text", autoComplete, maxLength, value, error, onChange }: TextFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-brand-800">
        {label} <span className="font-normal text-ink-soft">(optional)</span>
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        maxLength={maxLength}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-base shadow-sm focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-100",
          error ? "border-red-500" : "border-brand-200",
        )}
      />
      <p id={errorId} role={error ? "alert" : undefined} className="mt-1 min-h-5 text-sm text-red-700">
        {error}
      </p>
    </div>
  );
}

const statusCopy: Record<DonationStatus, string> = {
  CREATED: "Donation created. Waiting for payment.",
  PENDING: "Payment is pending confirmation from the trust's server.",
  SUCCESS: "The trust's server has confirmed your payment. Thank you for your generosity.",
  FAILED: "The trust's server reports that this payment did not succeed.",
  CANCELLED: "This donation was cancelled.",
};

export function DonationForm() {
  const payment = getPaymentConfig(siteConfig.payment.upiId, siteConfig.payment.payeeName);
  const backendEnabled = siteConfig.api.enabled;
  const canPay = backendEnabled || payment.ready;

  const [donorName, setDonorName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [purpose, setPurpose] = useState("");
  const [choice, setChoice] = useState<AmountChoice | null>(siteConfig.payment.presetAmounts[1]);
  const [customValue, setCustomValue] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  const [donationId, setDonationId] = useState<string | null>(null);
  const [backendStatus, setBackendStatus] = useState<DonationStatus | null>(null);
  const [checking, setChecking] = useState(false);

  const amount: number | null = choice === "custom" ? (customValue.trim() === "" ? null : Number(customValue)) : choice;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(null);
    setFailure(null);

    const parsed = donationFormSchema.safeParse({
      donorName,
      mobile,
      email,
      purpose,
      amount: amount === null || Number.isNaN(amount) ? undefined : amount,
    });
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error) as Errors);
      return;
    }
    setErrors({});
    const data = parsed.data;

    setLoading(true);
    try {
      if (backendEnabled) {
        // Verified flow: the backend creates the donation and returns the UPI link.
        const created = await createDonation({
          donorName: data.donorName || undefined,
          mobile: data.mobile || undefined,
          email: data.email || undefined,
          purpose: data.purpose || undefined,
          amount: data.amount,
          currency: "INR",
          method: "UPI",
        });
        setDonationId(created.id);
        setBackendStatus(created.status);
        if (created.upiLink) window.location.href = created.upiLink;
        setNotice("Complete the payment in your UPI app, then use “Check payment status”.");
      } else if (payment.ready) {
        // Development-mode placeholder: opens the donor's UPI app only.
        const link = buildUpiLink({
          upiId: payment.upiId,
          payeeName: payment.payeeName,
          amount: data.amount,
          note: data.purpose || "Donation",
        });
        window.location.href = link;
        setNotice(
          "Development mode: your UPI app should open. This website cannot confirm whether a payment was completed, and no receipt or status is recorded until the trust's backend is connected.",
        );
      }
    } catch {
      setFailure("We could not start the payment. Please try again later.");
    } finally {
      setLoading(false);
    }
  }

  async function checkStatus() {
    if (!donationId) return;
    setChecking(true);
    setFailure(null);
    try {
      const result = await getDonationStatus(donationId);
      setBackendStatus(result.status);
    } catch {
      setFailure("Could not retrieve the payment status right now. Please try again shortly.");
    } finally {
      setChecking(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Donation form"
      className="space-y-5 rounded-3xl border border-brand-100 bg-white p-6 shadow-card sm:p-8"
    >
      {!canPay && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900"
        >
          <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-bold">Configuration required — payments are not enabled</p>
            <p className="mt-1">{payment.ready ? "" : payment.reason}</p>
            <p className="mt-1">
              The form below is a preview. The Pay Now button is disabled until a valid UPI ID is configured.
            </p>
          </div>
        </div>
      )}
      {canPay && !backendEnabled && (
        <p className="flex items-start gap-2 rounded-xl bg-accent-soft px-4 py-3 text-sm text-brand-800">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          Development mode: the payment is made directly in your UPI app and is not verified by this website.
        </p>
      )}

      <DonationAmount
        choice={choice}
        customValue={customValue}
        error={errors.amount}
        onChoiceChange={(c) => {
          setChoice(c);
          setErrors((prev) => ({ ...prev, amount: undefined }));
        }}
        onCustomChange={(v) => {
          setCustomValue(v);
          setErrors((prev) => ({ ...prev, amount: undefined }));
        }}
      />

      <div className="grid gap-x-5 sm:grid-cols-2">
        <TextField
          name="donorName"
          label="Donor Name"
          autoComplete="name"
          maxLength={100}
          value={donorName}
          error={errors.donorName}
          onChange={setDonorName}
        />
        <TextField
          name="mobile"
          label="Mobile Number"
          type="tel"
          autoComplete="tel"
          maxLength={16}
          value={mobile}
          error={errors.mobile}
          onChange={setMobile}
        />
        <TextField
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          maxLength={254}
          value={email}
          error={errors.email}
          onChange={setEmail}
        />
        <TextField
          name="purpose"
          label="Donation Purpose"
          maxLength={150}
          value={purpose}
          error={errors.purpose}
          onChange={setPurpose}
        />
      </div>

      <div className="rounded-2xl border border-brand-100 bg-brand-50/60 p-4">
        <p className="text-sm font-semibold text-brand-800">Payment method</p>
        <p className="mt-1 text-base font-bold text-brand-700">Google Pay / UPI</p>
      </div>

      <PaymentButton
        amount={amount !== null && !Number.isNaN(amount) ? amount : null}
        disabled={!canPay}
        loading={loading}
      />

      <p className="flex items-start gap-2 text-xs text-ink-soft">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-leaf-600" aria-hidden="true" />
        We never ask for your UPI PIN, card details or banking passwords. Enter your PIN only inside your own UPI app.
      </p>

      <div aria-live="polite" className="space-y-3">
        {notice && <p className="rounded-xl bg-accent-soft px-4 py-3 text-sm font-medium text-brand-800">{notice}</p>}
        {failure && (
          <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
            {failure}
          </p>
        )}
        {backendStatus && (
          <p className="rounded-xl bg-brand-50 px-4 py-3 text-sm font-medium text-brand-800">
            {statusCopy[backendStatus]}
          </p>
        )}
      </div>
      {donationId && backendStatus !== "SUCCESS" && (
        <Button onClick={checkStatus} disabled={checking} variant="outline" size="sm">
          {checking ? "Checking…" : "Check payment status"}
        </Button>
      )}
    </form>
  );
}
