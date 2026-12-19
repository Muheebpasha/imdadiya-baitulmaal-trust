import Image from "next/image";
import type { TeamMember } from "@/types/team";

const platformLabel: Record<NonNullable<TeamMember["socials"]>[number]["platform"], string> = {
  linkedin: "LinkedIn",
  facebook: "Facebook",
  x: "X",
  website: "Website",
};

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-brand-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover">
      <div className="relative">
        <Image
          src={member.photo}
          alt={member.photoAlt}
          width={400}
          height={400}
          sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 100vw"
          loading="lazy"
          className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {member.isSample && (
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-800 shadow">
            Sample data
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-brand-800">{member.fullName}</h3>
        <p className="mt-1 text-sm font-semibold text-leaf-600">{member.designation}</p>
        <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{member.bio}</p>
        {member.socials && member.socials.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2 text-sm">
            {member.socials.map((s) => (
              <li key={s.platform}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.fullName} on ${platformLabel[s.platform]}`}
                  className="rounded-full border border-brand-200 px-3 py-1 font-medium text-brand-700 transition-colors hover:bg-brand-700 hover:text-white"
                >
                  {platformLabel[s.platform]}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
