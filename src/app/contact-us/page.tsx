import type { Metadata } from "next";
import { MapPinned } from "lucide-react";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { ContactForm } from "@/components/contact/ContactForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/config/site";
import { breadcrumbJsonLd, buildMetadata, webPageJsonLd } from "@/lib/seo";

const description = "Get in touch with Imdadiya Baitul-Maal Trust. Send us a message or find our contact details.";

export const metadata: Metadata = buildMetadata({ title: "Contact Us", description, path: "/contact-us" });

export default function ContactUsPage() {
  const { mapEmbedUrl, mapLinkUrl } = siteConfig.contact;
  const safeEmbed = mapEmbedUrl && mapEmbedUrl.startsWith("https://www.google.com/maps/embed") ? mapEmbedUrl : null;

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ name: "Contact Us", description, path: "/contact-us", type: "ContactPage" }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact Us", path: "/contact-us" },
          ]),
        ]}
      />
      <PageHero title="Contact Us" description={description} breadcrumb="Contact Us" />

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.2fr_1fr] lg:px-8">
        <section aria-labelledby="contact-form-heading">
          <h2 id="contact-form-heading" className="mb-5 text-2xl font-extrabold text-brand-800">
            Send Us a Message
          </h2>
          <ContactForm />
        </section>

        <div className="space-y-8">
          <section
            aria-labelledby="contact-info-heading"
            className="rounded-3xl border border-brand-100 bg-accent-soft/50 p-7 shadow-card"
          >
            <h2 id="contact-info-heading" className="mb-6 text-2xl font-extrabold text-brand-800">
              Contact Information
            </h2>
            <ContactDetails />
          </section>

          <section aria-labelledby="map-heading">
            <h2 id="map-heading" className="mb-4 text-2xl font-extrabold text-brand-800">
              Our Location
            </h2>
            {safeEmbed ? (
              <iframe
                title={`Map showing the location of ${siteConfig.name}`}
                src={safeEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="aspect-[4/3] w-full rounded-3xl border-0 shadow-card"
                allowFullScreen
              />
            ) : (
              <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-3xl border border-dashed border-brand-200 bg-brand-50 p-6 text-center">
                <MapPinned className="h-10 w-10 text-brand-500" aria-hidden="true" />
                <p className="mt-3 font-semibold text-brand-800">Map not configured yet</p>
                <p className="mt-1 text-sm text-ink-soft">
                  Set <code className="rounded bg-white px-1">NEXT_PUBLIC_MAP_EMBED_URL</code> once the trust confirms
                  its location.
                </p>
              </div>
            )}
            {mapLinkUrl && (
              <a
                href={mapLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block font-semibold text-brand-700 underline underline-offset-4"
              >
                Open in Google Maps
              </a>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
