"use client";

import { Button } from "@/components/ui/Button";

export default function ErrorBoundary({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section role="alert" className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <h1 className="text-3xl font-extrabold text-brand-800">Something went wrong</h1>
      <p className="mt-4 text-lg text-ink-soft">An unexpected error occurred. Please try again.</p>
      <Button onClick={reset} className="mt-8">
        Try again
      </Button>
    </section>
  );
}
