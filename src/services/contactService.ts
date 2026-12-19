import { siteConfig } from "@/config/site";
import type { ContactFormValues, ContactSubmissionResult } from "@/types/contact";
import { apiRequest } from "./apiClient";

/**
 * POST /api/v1/contact
 *
 * Until the backend is enabled this is a DEMO: the message is NOT sent anywhere and the
 * result says so explicitly. The UI must never present a demo result as delivered.
 */
export async function submitContactForm(values: ContactFormValues): Promise<ContactSubmissionResult> {
  if (siteConfig.api.enabled) {
    await apiRequest<void>("/contact", { method: "POST", body: values });
    return { status: "delivered", message: "Thank you. Your message has been sent to the trust." };
  }

  await new Promise((resolve) => setTimeout(resolve, 600));
  return {
    status: "demo",
    message:
      "Demo mode: your message was validated but has NOT been sent, because the contact service is not connected yet.",
  };
}
