import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-leaf-600">Error 404</p>
      <h1 className="mt-3 text-4xl font-extrabold text-brand-800">Page not found</h1>
      <p className="mt-4 text-lg text-ink-soft">The page you are looking for does not exist or may have moved.</p>
      <Button href="/" className="mt-8">
        Back to Home
      </Button>
    </section>
  );
}
