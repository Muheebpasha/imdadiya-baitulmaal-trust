import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, Compass, Eye, Handshake, ListChecks, Sparkles, Target } from "lucide-react";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { siteContent } from "@/data/siteContent";
import { breadcrumbJsonLd, buildMetadata, webPageJsonLd } from "@/lib/seo";

const description =
  "Learn about Imdadiya Baitul-Maal Trust: our introduction, mission, vision, values, objectives and registration information.";

export const metadata: Metadata = buildMetadata({ title: "About Us", description, path: "/about-us" });

function Block({
  id,
  icon,
  title,
  children,
}: {
  id: string;
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="rounded-3xl border border-brand-100 bg-white p-7 shadow-card sm:p-9">
      <div className="flex items-center gap-4">
        <span
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-leaf-500 text-white"
          aria-hidden="true"
        >
          {icon}
        </span>
        <h2 id={id} className="text-2xl font-extrabold text-brand-800">
          {title}
        </h2>
      </div>
      <div className="mt-5 text-lg leading-relaxed text-ink-soft">{children}</div>
    </section>
  );
}

export default function AboutUsPage() {
  const { about } = siteContent;
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ name: "About Us", description, path: "/about-us", type: "AboutPage" }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About Us", path: "/about-us" },
          ]),
        ]}
      />
      <PageHero title="About Us" description={description} breadcrumb="About Us" />

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Block id="intro-heading" icon={<Sparkles className="h-6 w-6" />} title="Organisation Introduction">
            <p className="font-semibold text-brand-800">{siteConfig.name}</p>
            <p className="mt-2">{about.introduction}</p>
          </Block>
          <Image
            src="/images/about/about.svg"
            alt="Sample artwork for the about page"
            width={1200}
            height={900}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-card-hover"
          />
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <Block id="mission-heading" icon={<Target className="h-6 w-6" />} title="Our Mission">
            <p>{about.mission}</p>
          </Block>
          <Block id="vision-heading" icon={<Eye className="h-6 w-6" />} title="Our Vision">
            <p>{about.vision}</p>
          </Block>
        </div>

        <section aria-labelledby="values-heading" className="py-6">
          <SectionHeading id="values-heading" title="Our Values" eyebrow="What Guides Us" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((v) => (
              <li
                key={v.title}
                className="rounded-3xl bg-accent-soft/70 p-6 text-center transition-transform duration-300 hover:-translate-y-1"
              >
                <Compass className="mx-auto h-8 w-8 text-leaf-600" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-bold text-brand-800">{v.title}</h3>
                <p className="mt-1 text-ink-soft">{v.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <Block id="objectives-heading" icon={<ListChecks className="h-6 w-6" />} title="Our Objectives">
          <ul className="list-disc space-y-2 pl-6 marker:text-leaf-500">
            {about.objectives.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </Block>

        <Block id="registration-heading" icon={<BadgeCheck className="h-6 w-6" />} title="Registration Information">
          <dl className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-brand-50 p-4">
              <dt className="text-sm font-semibold uppercase tracking-wide text-brand-600">Organisation</dt>
              <dd className="mt-1 text-xl font-bold text-brand-800">{siteConfig.name}</dd>
            </div>
            <div className="rounded-2xl bg-brand-50 p-4">
              <dt className="text-sm font-semibold uppercase tracking-wide text-brand-600">Registration Number</dt>
              <dd className="mt-1 text-xl font-bold text-brand-800">{siteConfig.registrationNumber}</dd>
            </div>
          </dl>
          <p className="mt-4 text-base">{about.registrationNote}</p>
        </Block>

        <Block id="commitment-heading" icon={<Handshake className="h-6 w-6" />} title="Community Commitment">
          <p>{about.commitment}</p>
        </Block>

        <p className="rounded-2xl bg-accent-soft px-5 py-3 text-center text-sm text-brand-800">
          Mission, vision, values and objectives shown here are draft text and remain editable until approved by the
          trust.
        </p>
      </div>
    </>
  );
}
