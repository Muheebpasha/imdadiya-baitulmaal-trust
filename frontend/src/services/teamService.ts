import { siteConfig } from "@/config/site";
import { teamMembers } from "@/data/team";
import type { TeamMember } from "@/types/team";
import { apiRequest } from "./apiClient";

/** GET /api/v1/team — falls back to local sample data until the backend is enabled. */
export async function getTeamMembers(): Promise<TeamMember[]> {
  if (siteConfig.api.enabled) {
    return apiRequest<TeamMember[]>("/team");
  }
  return [...teamMembers];
}
