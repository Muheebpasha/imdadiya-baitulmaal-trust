import { HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function DonationCTA() {
  return (
    <section
      aria-labelledby="donation-cta-heading"
      className="relative overflow-hidden bg-gradient-to-r from-leaf-700 via-leaf-600 to-brand-700 py-16 text-white sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 top-0 h-64 w-64 rounded-full bg-white/10 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-brand-300/20 blur-3xl"
      />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 id="donation-cta-heading" className="text-3xl font-extrabold sm:text-4xl">
          Your Contribution Can Make a Difference
        </h2>
        <p className="mt-4 text-lg text-white/90">
          Support our mission and help us extend assistance to those who need it.
        </p>
        <Button href="/donate" variant="light" size="lg" className="mt-8 bg-white !text-brand-800 hover:!bg-brand-50">
          <HeartHandshake className="h-5 w-5" aria-hidden="true" />
          Donate Now
        </Button>
      </div>
    </section>
  );
}
