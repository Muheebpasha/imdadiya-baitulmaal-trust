import { describe, expect, it } from "vitest";
import { contactFormSchema, donationFormSchema, fieldErrors } from "@/lib/validations";

const validContact = {
  fullName: "Test User",
  email: "test@example.org",
  phone: "9876543210",
  subject: "Hello",
  message: "This is a valid message.",
};

describe("contactFormSchema", () => {
  it("accepts valid input", () => {
    expect(contactFormSchema.safeParse(validContact).success).toBe(true);
  });

  it("reports required, email, phone and length errors", () => {
    const result = contactFormSchema.safeParse({
      fullName: "",
      email: "nope",
      phone: "abc",
      subject: "",
      message: "short",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const errors = fieldErrors(result.error);
      expect(Object.keys(errors).sort()).toEqual(["email", "fullName", "message", "phone", "subject"]);
      expect(errors.email).toMatch(/valid email/i);
    }
  });

  it("enforces maximum message length", () => {
    expect(contactFormSchema.safeParse({ ...validContact, message: "x".repeat(2001) }).success).toBe(false);
  });
});

describe("donationFormSchema", () => {
  it("accepts an amount with all optional fields empty", () => {
    expect(
      donationFormSchema.safeParse({ donorName: "", mobile: "", email: "", purpose: "", amount: 500 }).success,
    ).toBe(true);
  });

  it.each([0, -5, 1.5, 100001])("rejects invalid amount %s", (amount) => {
    expect(donationFormSchema.safeParse({ amount }).success).toBe(false);
  });

  it("rejects a missing amount", () => {
    expect(donationFormSchema.safeParse({}).success).toBe(false);
  });

  it("validates optional mobile and email only when provided", () => {
    expect(donationFormSchema.safeParse({ amount: 100, mobile: "12345" }).success).toBe(false);
    expect(donationFormSchema.safeParse({ amount: 100, mobile: "+91 98765 43210" }).success).toBe(true);
    expect(donationFormSchema.safeParse({ amount: 100, email: "bad" }).success).toBe(false);
  });
});
