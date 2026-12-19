import type { Metadata } from "next";
import { SliderManager } from "@/components/admin/SliderManager";

export const metadata: Metadata = { title: "Homepage slider" };

export default function AdminSliderPage() {
  return <SliderManager />;
}
