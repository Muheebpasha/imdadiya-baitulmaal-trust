import { GraduationCap, HandCoins, HeartPulse, LifeBuoy, Users, Utensils, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { initiatives, type InitiativeIcon } from "@/data/initiatives";

const icons: Record<InitiativeIcon, LucideIcon> = {
  "graduation-cap": GraduationCap,
  "heart-pulse": HeartPulse,
  users: Users,
  "life-buoy": LifeBuoy,
  "hand-coins": HandCoins,
  utensils: Utensils,
};

export function InitiativesSection() {
  return (
    <section aria-labelledby="initiatives-heading" className="bg-accent-soft/60 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="initiatives-heading"
          eyebrow="Our Initiatives"
          title="Areas of Focus"
          description="Suggested focus areas for the trust's welfare work. These will be updated once the trust confirms its programmes."
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {initiatives.map((item) => {
            const Icon = icons[item.icon];
            return (
              <li
                key={item.id}
                className="group rounded-3xl border border-brand-100 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-leaf-100 hover:shadow-card-hover"
              >
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-leaf-500 text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-brand-800">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{item.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
