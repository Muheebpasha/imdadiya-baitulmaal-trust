import type { Metadata } from "next";
import { HeartHandshake, Lock, Smartphone } from "lucide-react";
import { DonationForm } from "@/components/donation/DonationForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/config/site";
import { breadcrumbJsonLd, buildMetadata, webPageJsonLd } from "@/lib/seo";

const description = "Every contribution brings us closer to helping our community.";

export const metadata: Metadata = buildMetadata({
  title: "Donate",
  description: "Support Imdadiya Baitul-Maal Trust. Make a contribution via Google Pay / UPI to help our community.",
  path: "/donate",
});

const points = [
  {
    icon: Smartphone,
    title: "Pay with Google Pay / UPI",
    text: "Choose an amount and complete the payment inside your own UPI app.",
  },
  {
    icon: Lock,
    title: "Your PIN stays private",
    text: "This website never asks for your UPI PIN, card details or banking passwords.",
  },
  {
    icon: HeartHandshake,
    title: "Trust registration",
    text: `Registered as ${siteConfig.name}, Reg No: ${siteConfig.registrationNumber}.`,
  },
];

export default function DonatePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ name: "Donate", description, path: "/donate" }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Donate", path: "/donate" },
          ]),
        ]}
      />
      <PageHero title={`Support ${siteConfig.name}`} description={description} breadcrumb="Donate" />

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.4fr_1fr] lg:px-8">
        <section aria-labelledby="donation-form-heading">
          <h2 id="donation-form-heading" className="mb-5 text-2xl font-extrabold text-brand-800">
            Make a Contribution
          </h2>
          <DonationForm />
        </section>
        <aside aria-label="About donating" className="space-y-5 lg:pt-12">
          {points.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4 rounded-3xl border border-brand-100 bg-accent-soft/50 p-5">
              <span
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-700 text-white"
                aria-hidden="true"
              >
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-bold text-brand-800">{title}</h3>
                <p className="mt-1 text-ink-soft">{text}</p>
              </div>
            </div>
          ))}
        </aside>
      </div>
    </>
  );
}
