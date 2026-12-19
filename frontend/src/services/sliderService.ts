import { siteConfig } from "@/config/site";
import { seedSlides } from "@/data/slides";
import type { Slide, SlideInput } from "@/types/slider";
import { apiRequest } from "./apiClient";

/**
 * Slider service.
 *
 * PUBLIC (used by the homepage):
 *   getActiveSlides()  demo: sample slides   | API: GET /slides?active=true
 *
 * ADMIN (used by the dashboard):
 *   DEMO MODE keeps slides in memory in the browser tab. They are lost on
 *   refresh, are NOT shared with other devices and do NOT change the public
 *   homepage. API MODE calls the proposed endpoints below; the backend must
 *   enforce permissions and store uploaded images (see the media library work).
 *     GET /admin/slides | POST /admin/slides | PUT /admin/slides/{id}
 *     DELETE /admin/slides/{id} | PUT /admin/slides/order  { ids: string[] }
 */

const byOrder = (a: Slide, b: Slide) => a.order - b.order;
export const isLive = (s: Slide) => s.active && s.status === "published";

export async function getActiveSlides(): Promise<Slide[]> {
  if (siteConfig.api.enabled) {
    const slides = await apiRequest<Slide[]>("/slides?active=true");
    return slides.filter(isLive).sort(byOrder);
  }
  return seedSlides.filter(isLive).sort(byOrder);
}

// ---- Admin (demo store) ---------------------------------------------------

let store: Slide[] = structuredClone(seedSlides);
const now = () => new Date().toISOString();

export const isDemoSliderStore = () => !siteConfig.api.enabled;

export async function listSlides(): Promise<Slide[]> {
  if (siteConfig.api.enabled) return (await apiRequest<Slide[]>("/admin/slides")).sort(byOrder);
  return structuredClone(store).sort(byOrder);
}

export async function createSlide(input: SlideInput): Promise<Slide> {
  if (siteConfig.api.enabled) return apiRequest<Slide>("/admin/slides", { method: "POST", body: input });
  const slide: Slide = {
    ...input,
    id: crypto.randomUUID(),
    order: store.reduce((max, s) => Math.max(max, s.order), 0) + 1,
    createdAt: now(),
    updatedAt: now(),
  };
  store = [...store, slide];
  return structuredClone(slide);
}

export async function updateSlide(id: string, input: SlideInput): Promise<Slide> {
  if (siteConfig.api.enabled) return apiRequest<Slide>(`/admin/slides/${encodeURIComponent(id)}`, { method: "PUT", body: input });
  const current = store.find((s) => s.id === id);
  if (!current) throw new Error("This slide no longer exists.");
  const updated: Slide = { ...current, ...input, updatedAt: now() };
  store = store.map((s) => (s.id === id ? updated : s));
  return structuredClone(updated);
}

export async function deleteSlide(id: string): Promise<void> {
  if (siteConfig.api.enabled) {
    await apiRequest<void>(`/admin/slides/${encodeURIComponent(id)}`, { method: "DELETE" });
    return;
  }
  store = store.filter((s) => s.id !== id);
}

/** Persists a new order. `ids` lists every slide id in the desired order. */
export async function reorderSlides(ids: string[]): Promise<Slide[]> {
  if (siteConfig.api.enabled) {
    await apiRequest<void>("/admin/slides/order", { method: "PUT", body: { ids } });
    return listSlides();
  }
  store = ids.map((id, i) => ({ ...(store.find((s) => s.id === id) as Slide), order: i + 1, updatedAt: now() }));
  return structuredClone(store);
}
