import type { Metadata } from "next";
import Link from "next/link";
import { EmptyState } from "@/components/admin/EmptyState";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { getAdminOverview, publicPageLinks } from "@/services/adminOverviewService";

export const metadata: Metadata = { title: "Dashboard" };

export default async function AdminDashboardPage() {
  const overview = await getAdminOverview();

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-semibold text-ink">Dashboard</h1>
        {overview.isDemo ? <StatusBadge tone="demo">Demo data</StatusBadge> : null}
      </div>

      <section aria-labelledby="stats-heading">
        <h2 id="stats-heading" className="sr-only">
          Website overview
        </h2>
        <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {overview.stats.map((stat) => (
            <div key={stat.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-card">
              <dt className="text-sm text-ink-soft">{stat.label}</dt>
              <dd className="mt-2 font-display text-3xl font-semibold text-brand-800">
                {stat.value ?? <span aria-label="Not available">&ndash;</span>}
              </dd>
              <p className="mt-2 text-xs text-ink-soft">{stat.note}</p>
            </div>
          ))}
        </dl>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section aria-labelledby="recent-heading" className="space-y-3">
          <h2 id="recent-heading" className="text-lg font-semibold text-ink">
            Recent content updates
          </h2>
          {overview.recentUpdates.length === 0 ? (
            <EmptyState
              title="No updates yet"
              description="Changes to slides, gallery and page content will be listed here once editing is available."
            />
          ) : (
            <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
              {overview.recentUpdates.map((u) => (
                <li key={u.id} className="flex justify-between gap-4 px-4 py-3 text-sm">
                  <span className="text-ink">{u.summary}</span>
                  <time className="shrink-0 text-ink-soft" dateTime={u.at}>
                    {new Date(u.at).toLocaleDateString("en-IN")}
                  </time>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section aria-labelledby="actions-heading" className="space-y-3">
          <h2 id="actions-heading" className="text-lg font-semibold text-ink">
            Quick actions
          </h2>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-card">
            <p className="text-sm text-ink-soft">Open a public page to check how it looks.</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {publicPageLinks.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} target="_blank" rel="noopener" className="inline-block rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-ink hover:bg-slate-50">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-ink-soft">
              Editing shortcuts (add slide, upload image) will appear here as each section is built.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
