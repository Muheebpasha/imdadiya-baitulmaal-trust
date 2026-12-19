export interface ContactFormValues {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export type ContactSubmissionStatus = "demo" | "delivered";

export interface ContactSubmissionResult {
  /**
   * `demo`: handled by the local mock service; nothing was delivered to the trust.
   * `delivered`: the backend accepted the message.
   */
  status: ContactSubmissionStatus;
  message: string;
}
