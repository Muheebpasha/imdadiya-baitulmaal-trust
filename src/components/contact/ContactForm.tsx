"use client";

import { useId, useState, type FormEvent } from "react";
import { CircleCheck, Info, LoaderCircle, Send, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { contactFormSchema, fieldErrors } from "@/lib/validations";
import { submitContactForm } from "@/services/contactService";
import type { ContactFormValues, ContactSubmissionResult } from "@/types/contact";

const initialValues: ContactFormValues = { fullName: "", email: "", phone: "", subject: "", message: "" };
type Errors = Partial<Record<keyof ContactFormValues, string>>;

interface FieldProps {
  name: keyof ContactFormValues;
  label: string;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
  maxLength: number;
  value: string;
  error?: string;
  onChange: (name: keyof ContactFormValues, value: string) => void;
}

function Field({ name, label, type = "text", autoComplete, multiline, maxLength, value, error, onChange }: FieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const common = {
    id,
    name,
    value,
    maxLength,
    required: true,
    autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(name, e.target.value),
    className: cn(
      "mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-base text-ink shadow-sm transition-colors placeholder:text-slate-400",
      "focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-100",
      error ? "border-red-500" : "border-brand-200",
    ),
  };
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-brand-800">
        {label}{" "}
        <span aria-hidden="true" className="text-red-600">
          *
        </span>
      </label>
      {multiline ? <textarea rows={5} {...common} /> : <input type={type} {...common} />}
      <div className="mt-1 flex justify-between gap-3 text-sm">
        <p id={errorId} role={error ? "alert" : undefined} className="text-red-700">
          {error}
        </p>
        {multiline && (
          <span className="ml-auto text-ink-soft">
            {value.length}/{maxLength}
          </span>
        )}
      </div>
    </div>
  );
}

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ContactSubmissionResult | null>(null);
  const [failure, setFailure] = useState<string | null>(null);

  const handleChange = (name: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResult(null);
    setFailure(null);

    const parsed = contactFormSchema.safeParse(values);
    if (!parsed.success) {
      const found = fieldErrors(parsed.error) as Errors;
      setErrors(found);
      const first = (Object.keys(found)[0] ?? "") as string;
      document.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const response = await submitContactForm(parsed.data);
      setResult(response);
      if (response.status === "delivered") setValues(initialValues);
    } catch {
      setFailure("Sorry, something went wrong while sending your message. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Contact form"
      className="space-y-4 rounded-3xl border border-brand-100 bg-white p-6 shadow-card sm:p-8"
    >
      <p className="flex items-start gap-2 rounded-xl bg-accent-soft px-4 py-3 text-sm text-brand-800">
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        Demo mode: until the trust&apos;s backend is connected, messages are validated but not sent anywhere.
      </p>

      <div className="grid gap-x-5 sm:grid-cols-2">
        <Field
          name="fullName"
          label="Full Name"
          autoComplete="name"
          maxLength={100}
          value={values.fullName}
          error={errors.fullName}
          onChange={handleChange}
        />
        <Field
          name="email"
          label="Email Address"
          type="email"
          autoComplete="email"
          maxLength={254}
          value={values.email}
          error={errors.email}
          onChange={handleChange}
        />
        <Field
          name="phone"
          label="Phone Number"
          type="tel"
          autoComplete="tel"
          maxLength={20}
          value={values.phone}
          error={errors.phone}
          onChange={handleChange}
        />
        <Field
          name="subject"
          label="Subject"
          maxLength={150}
          value={values.subject}
          error={errors.subject}
          onChange={handleChange}
        />
      </div>
      <Field
        name="message"
        label="Message"
        multiline
        maxLength={2000}
        value={values.message}
        error={errors.message}
        onChange={handleChange}
      />

      <div aria-live="polite">
        {result && (
          <p
            className={cn(
              "flex items-start gap-2 rounded-xl px-4 py-3 text-sm font-medium",
              result.status === "delivered" ? "bg-leaf-50 text-leaf-700" : "bg-amber-50 text-amber-900",
            )}
          >
            {result.status === "delivered" ? (
              <CircleCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            ) : (
              <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            )}
            {result.message}
          </p>
        )}
        {failure && (
          <p
            role="alert"
            className="flex items-start gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
          >
            <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            {failure}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" disabled={submitting} aria-busy={submitting} className="w-full sm:w-auto">
        {submitting ? (
          <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="h-5 w-5" aria-hidden="true" />
        )}
        {submitting ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}
