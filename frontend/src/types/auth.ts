/**
 * Proposed roles (to be confirmed before backend work).
 * IMPORTANT: the frontend only uses roles to decide what to *show*.
 * Real permission checks must be enforced by Spring Security on the server.
 */
export type Role = "SUPER_ADMIN" | "ADMIN" | "CONTENT_EDITOR";

export const roleLabels: Record<Role, string> = {
  SUPER_ADMIN: "Super admin",
  ADMIN: "Admin",
  CONTENT_EDITOR: "Content editor",
};

export interface AdminUser {
  id: string;
  name: string;
  email: string | null;
  role: Role;
  /** True while the user comes from local demo data instead of the backend. */
  isDemo: boolean;
}
