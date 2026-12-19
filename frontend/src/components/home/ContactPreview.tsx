import { ArrowRight } from "lucide-react";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ContactPreview() {
  return (
    <section aria-labelledby="contact-preview-heading" className="bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeading
            id="contact-preview-heading"
            align="left"
            eyebrow="Get in Touch"
            title="Contact Us"
            description="We would be glad to hear from you."
          />
          <Button href="/contact-us" variant="primary" className="mt-8">
            Contact Page
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Button>
        </div>
        <div className="rounded-3xl border border-brand-100 bg-accent-soft/50 p-8 shadow-card">
          <ContactDetails />
        </div>
      </div>
    </section>
  );
}
