import { navItems, payNowItem, siteConfig } from "@/config/site";
import { apiRequest } from "./apiClient";

export interface OverviewStat {
  id: string;
  label: string;
  /** null = not available yet; the UI shows a dash and the note. */
  value: number | null;
  note: string;
}

export interface RecentUpdate {
  id: string;
  summary: string;
  at: string;
}

export interface AdminOverview {
  stats: OverviewStat[];
  recentUpdates: RecentUpdate[];
  isDemo: boolean;
}

/**
 * Dashboard overview.
 *
 * DEMO MODE: only facts that really exist in the code are shown as numbers
 * (the number of public pages). Everything else is null so the UI shows an
 * honest "not available yet" instead of an invented figure. No donation,
 * beneficiary or financial statistics are ever generated here.
 *
 * API MODE: expects `GET /admin/overview` returning `AdminOverview`.
 */
export async function getAdminOverview(): Promise<AdminOverview> {
  if (siteConfig.api.enabled) {
    const data = await apiRequest<Omit<AdminOverview, "isDemo">>("/admin/overview");
    return { ...data, isDemo: false };
  }
  return {
    isDemo: true,
    stats: [
      {
        id: "pages",
        label: "Public pages",
        value: navItems.length + 1, // nav pages + /donate
        note: "Counted from the site's own routes.",
      },
      { id: "sliders", label: "Active homepage slides", value: null, note: "Available after slider management is built." },
      { id: "gallery", label: "Gallery images", value: null, note: "Available after gallery management is built." },
      { id: "team", label: "Team members", value: null, note: "Available after team management is built." },
    ],
    recentUpdates: [],
  };
}

export const publicPageLinks = [...navItems, payNowItem];
