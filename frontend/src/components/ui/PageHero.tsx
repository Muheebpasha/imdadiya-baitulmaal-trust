import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  title: string;
  description: string;
  breadcrumb: string;
}

/** Page banner with semantic h1 and visible breadcrumb navigation. */
export function PageHero({ title, description, breadcrumb }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-700 to-brand-600 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-leaf-500/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-brand-300/20 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-white/80">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="rounded underline-offset-4 hover:text-white hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-4 w-4" />
            </li>
            <li aria-current="page" className="font-semibold text-white">
              {breadcrumb}
            </li>
          </ol>
        </nav>
        <h1 className="animate-fade-up text-4xl font-extrabold sm:text-5xl">{title}</h1>
        <p className="animate-fade-up mt-4 max-w-2xl text-lg text-white/85 [animation-delay:120ms]">{description}</p>
      </div>
    </section>
  );
}
