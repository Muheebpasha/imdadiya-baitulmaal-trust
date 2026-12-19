import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteContent } from "@/data/siteContent";

export function AboutPreview() {
  const { heading, intro, mission, community } = siteContent.aboutPreview;
  return (
    <section aria-labelledby="about-preview-heading" className="bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-brand-100 to-leaf-100"
          />
          <Image
            src="/images/about/about.svg"
            alt="Sample artwork for the about section"
            width={1200}
            height={900}
            sizes="(min-width: 1024px) 560px, 100vw"
            loading="lazy"
            className="relative aspect-[4/3] w-full rounded-3xl object-cover shadow-card-hover"
          />
        </div>
        <div>
          <SectionHeading id="about-preview-heading" align="left" eyebrow="Who We Are" title={heading} />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
            <p>{intro}</p>
            <p>
              <strong className="text-brand-800">Our mission: </strong>
              {mission}
            </p>
            <p>{community}</p>
          </div>
          <Button href="/about-us" variant="primary" className="mt-8">
            Read More
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
