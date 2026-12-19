import { siteConfig } from "@/config/site";
import type { CreateDonationRequest, CreateDonationResponse, DonationStatusResponse } from "@/types/donation";
import { apiRequest, ApiError } from "./apiClient";

/**
 * POST /api/v1/donations
 * Creates a donation record on the backend. Requires the Spring Boot API; there is
 * deliberately no mock that fabricates an id or a "successful" status.
 */
export async function createDonation(request: CreateDonationRequest): Promise<CreateDonationResponse> {
  if (!siteConfig.api.enabled) {
    throw new ApiError("The donation service is not connected yet.", 503);
  }
  return apiRequest<CreateDonationResponse>("/donations", { method: "POST", body: request });
}

/**
 * GET /api/v1/donations/{id}/status
 * The only source of truth for payment status. The frontend must show SUCCESS
 * only when this endpoint (backed by the payment provider) says so.
 */
export async function getDonationStatus(id: string): Promise<DonationStatusResponse> {
  if (!siteConfig.api.enabled) {
    throw new ApiError("The donation service is not connected yet.", 503);
  }
  return apiRequest<DonationStatusResponse>(`/donations/${encodeURIComponent(id)}/status`);
}
