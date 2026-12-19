import { siteConfig } from "@/config/site";
import type { AdminUser } from "@/types/auth";
import { apiRequest } from "./apiClient";

/**
 * Current administrator.
 *
 * DEMO MODE (NEXT_PUBLIC_API_ENABLED != "true"): returns a fixed demo user.
 * There is NO login, NO session and NO security in this mode.
 *
 * API MODE: expects `GET /admin/me` from the future Spring Boot API
 * (authenticated by JWT). The server must enforce all permissions.
 */
export async function getCurrentAdmin(): Promise<AdminUser> {
  if (!siteConfig.api.enabled) {
    return { id: "demo", name: "Demo administrator", email: null, role: "SUPER_ADMIN", isDemo: true };
  }
  const user = await apiRequest<Omit<AdminUser, "isDemo">>("/admin/me");
  return { ...user, isDemo: false };
}
