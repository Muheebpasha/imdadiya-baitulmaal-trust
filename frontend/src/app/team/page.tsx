import type { Metadata } from "next";
import { Suspense } from "react";
import { JsonLd } from "@/components/ui/JsonLd";
import { TeamSkeleton } from "@/components/ui/LoadingSkeleton";
import { PageHero } from "@/components/ui/PageHero";
import { TeamGrid } from "@/components/team/TeamGrid";
import { breadcrumbJsonLd, buildMetadata, webPageJsonLd } from "@/lib/seo";
import { getTeamMembers } from "@/services/teamService";

const description = "The people working together towards our organisation's mission.";

export const metadata: Metadata = buildMetadata({
  title: "Meet Our Team",
  description: "Meet the team of Imdadiya Baitul-Maal Trust, the people working together towards the trust's mission.",
  path: "/team",
});

async function TeamContent() {
  const members = await getTeamMembers();
  return (
    <>
      {members.some((m) => m.isSample) && (
        <p className="mx-auto mb-8 max-w-2xl rounded-2xl bg-accent-soft px-5 py-3 text-center text-sm text-brand-800">
          The members below are <strong>sample entries</strong>, not real trustees or office bearers.
        </p>
      )}
      <TeamGrid members={members} />
    </>
  );
}

export default function TeamPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ name: "Meet Our Team", description, path: "/team" }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Team", path: "/team" },
          ]),
        ]}
      />
      <PageHero title="Meet Our Team" description={description} breadcrumb="Team" />
      <section aria-label="Team members" className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<TeamSkeleton />}>
            <TeamContent />
          </Suspense>
        </div>
      </section>
    </>
  );
}
