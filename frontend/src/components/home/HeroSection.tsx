import Image from "next/image";
import { ArrowRight, HeartHandshake } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { siteContent } from "@/data/siteContent";

export function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-brand-900 text-white">
      <Image src="/images/hero/hero.svg" alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-60" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-900 via-brand-900/85 to-brand-700/40"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.3fr_1fr] lg:px-8 lg:py-32">
        <div>
          <div className="animate-fade-up flex items-center gap-4">
            <BrandLogo size={72} priority className="h-16 w-16 rounded-full bg-white p-0.5 sm:h-[72px] sm:w-[72px]" />
            <p className="font-display text-lg font-bold leading-tight sm:text-xl">
              {siteConfig.name}
              <span className="block text-sm font-medium text-brand-300">Reg No: {siteConfig.registrationNumber}</span>
            </p>
          </div>
          <h1
            id="hero-heading"
            className="animate-fade-up mt-8 text-4xl font-extrabold leading-tight [animation-delay:100ms] sm:text-5xl lg:text-6xl"
          >
            {siteContent.hero.headline}
          </h1>
          <p className="animate-fade-up mt-5 max-w-xl text-lg leading-relaxed text-white/90 [animation-delay:200ms] sm:text-xl">
            {siteContent.hero.description}
          </p>
          <div className="animate-fade-up mt-9 flex flex-col gap-3 [animation-delay:300ms] sm:flex-row">
            <Button href="/donate" variant="pay" size="lg">
              <HeartHandshake className="h-5 w-5" aria-hidden="true" />
              Donate Now
            </Button>
            <Button href="/about-us" variant="light" size="lg">
              Learn More
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </div>
        <p className="animate-fade-in hidden self-end text-right text-xs text-white/60 lg:block">
          Hero artwork is a sample illustration. Replace with an approved photograph.
        </p>
      </div>
    </section>
  );
}
