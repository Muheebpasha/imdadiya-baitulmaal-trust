"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Hides the public header/footer on /admin routes. Wrap them in the root layout. */
export function PublicChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return <>{children}</>;
}
