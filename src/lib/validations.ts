import { z } from "zod";
import { siteConfig } from "@/config/site";

/** Indian mobile (optionally +91 / 0 prefixed) or a generic 7–15 digit international number. */
const PHONE_PATTERN = /^(?:\+?\d{1,3}[\s-]?)?(?:\d[\s-]?){6,14}\d$/;
const INDIAN_MOBILE_PATTERN = /^(?:\+?91[\s-]?|0)?[6-9]\d{9}$/;

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(254, "Email must be 254 characters or fewer.")
    .pipe(z.email("Please enter a valid email address.")),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your phone number.")
    .regex(PHONE_PATTERN, "Please enter a valid phone number."),
  subject: z
    .string()
    .trim()
    .min(3, "Subject must be at least 3 characters.")
    .max(150, "Subject must be 150 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(2000, "Message must be 2000 characters or fewer."),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

const { minAmount, maxAmount } = siteConfig.payment;

export const donationFormSchema = z.object({
  donorName: z.string().trim().max(100, "Name must be 100 characters or fewer.").optional().or(z.literal("")),
  mobile: z
    .string()
    .trim()
    .refine((v) => v === "" || INDIAN_MOBILE_PATTERN.test(v.replace(/[\s-]/g, "")), {
      message: "Please enter a valid 10-digit mobile number.",
    })
    .optional(),
  email: z
    .string()
    .trim()
    .refine((v) => v === "" || z.email().safeParse(v).success, { message: "Please enter a valid email address." })
    .optional(),
  amount: z
    .number({ error: "Please select or enter an amount." })
    .int("Please enter a whole-rupee amount.")
    .min(minAmount, `Minimum amount is ₹${minAmount}.`)
    .max(maxAmount, `Maximum amount is ₹${maxAmount.toLocaleString("en-IN")}.`),
  purpose: z.string().trim().max(150, "Purpose must be 150 characters or fewer.").optional(),
});

export type DonationFormInput = z.infer<typeof donationFormSchema>;

/** Flattens zod issues into a { fieldName: firstMessage } map. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!(key in out)) out[key] = issue.message;
  }
  return out;
}
