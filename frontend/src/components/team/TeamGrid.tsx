import { Users } from "lucide-react";
import type { TeamMember } from "@/types/team";
import { TeamCard } from "./TeamCard";

export function TeamGrid({ members }: { members: TeamMember[] }) {
  if (members.length === 0) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center rounded-3xl border border-dashed border-brand-200 p-10 text-center">
        <Users className="h-10 w-10 text-brand-500" aria-hidden="true" />
        <p className="mt-4 text-lg font-semibold text-brand-800">Team details coming soon</p>
        <p className="mt-1 text-ink-soft">The trust will publish its team here once approved.</p>
      </div>
    );
  }
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {members.map((member) => (
        <li key={member.id}>
          <TeamCard member={member} />
        </li>
      ))}
    </ul>
  );
}
