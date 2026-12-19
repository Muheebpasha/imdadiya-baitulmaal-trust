import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Admin" },
  robots: { index: false, follow: false },
};

/**
 * The admin UI is a preview until the backend provides authentication.
 * In production builds it returns 404 unless NEXT_PUBLIC_ADMIN_PREVIEW=true,
 * so it is not exposed by accident. This is NOT a security control: real
 * protection must come from Spring Security (JWT) on the server.
 */
export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  const previewEnabled = process.env.NEXT_PUBLIC_ADMIN_PREVIEW === "true";
  if (process.env.NODE_ENV === "production" && !previewEnabled) notFound();
  return <>{children}</>;
}
