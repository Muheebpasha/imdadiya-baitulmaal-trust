"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Bell, ChevronRight, ExternalLink, Menu, UserCircle, X } from "lucide-react";
import { adminNav } from "@/config/adminNav";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbs } from "@/lib/adminBreadcrumbs";
import { roleLabels, type AdminUser } from "@/types/auth";
import { AdminSearch } from "./AdminSearch";
import { DemoBanner } from "./DemoBanner";
import { StatusBadge } from "./StatusBadge";

function SidebarNav({ pathname, onNavigate }: { pathname: string; onNavigate: () => void }) {
  return (
    <nav aria-label="Admin sections" className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
      {adminNav.map((group) => (
        <div key={group.label}>
          <p className="px-3 text-xs font-medium text-brand-200">{group.label}</p>
          <ul className="mt-2 space-y-0.5">
            {group.items.map((item) => {
              const active = item.ready && (item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href));
              const base = "flex items-center gap-3 rounded-lg px-3 py-2 text-sm";
              return (
                <li key={item.id}>
                  {item.ready ? (
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={`${base} ${active ? "bg-white/10 font-semibold text-white" : "text-brand-100 hover:bg-white/5 hover:text-white"}`}
                    >
                      <item.icon aria-hidden="true" className={`h-4 w-4 ${active ? "text-[#d9b65f]" : ""}`} />
                      {item.label}
                    </Link>
                  ) : (
                    <span aria-disabled="true" title={item.milestone} className={`${base} cursor-not-allowed text-brand-200/50`}>
                      <item.icon aria-hidden="true" className="h-4 w-4" />
                      <span className="flex-1">{item.label}</span>
                      <span className="text-[11px]">{item.milestone}</span>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function AdminShell({ user, children }: { user: AdminUser; children: ReactNode }) {
  const pathname = usePathname() ?? "/admin";
  const [drawerOpen, setDrawerOpen] = useState(false);
  const crumbs = buildBreadcrumbs(pathname);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawerOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  const brand = (
    <Link href="/admin" className="flex items-center gap-3 px-5 py-4 text-white">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-sm font-bold text-[#d9b65f]" aria-hidden="true">
        IB
      </span>
      <span className="leading-tight">
        <span className="block font-display text-sm font-semibold">{siteConfig.shortName}</span>
        <span className="block text-xs text-brand-200">Website admin</span>
      </span>
    </Link>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-ink lg:grid lg:grid-cols-[16rem_1fr]">
      <a href="#admin-content" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">
        Skip to content
      </a>

      {/* Desktop sidebar */}
      <aside className="hidden bg-brand-900 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
        {brand}
        <SidebarNav pathname={pathname} onNavigate={() => undefined} />
      </aside>

      {/* Mobile drawer */}
      {drawerOpen ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button type="button" aria-label="Close menu" onClick={() => setDrawerOpen(false)} className="absolute inset-0 bg-slate-900/60" />
          <aside role="dialog" aria-modal="true" aria-label="Admin menu" className="relative flex h-full w-72 max-w-[85vw] flex-col bg-brand-900">
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setDrawerOpen(false)}
              className="absolute right-3 top-4 rounded-lg p-1.5 text-brand-100 hover:bg-white/10"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
            {brand}
            <SidebarNav pathname={pathname} onNavigate={() => setDrawerOpen(false)} />
          </aside>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-col">
        <DemoBanner />
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-6">
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen(true)}
            className="rounded-lg p-2 text-ink hover:bg-slate-100 lg:hidden"
          >
            <Menu aria-hidden="true" className="h-5 w-5" />
          </button>
          <div className="flex-1">
            <AdminSearch />
          </div>
          <Link href="/" target="_blank" rel="noopener" className="hidden items-center gap-1.5 text-sm text-brand-600 hover:underline sm:flex">
            View website <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>

          <details className="relative">
            <summary aria-label="Notifications" className="flex cursor-pointer list-none rounded-lg p-2 text-ink hover:bg-slate-100">
              <Bell aria-hidden="true" className="h-5 w-5" />
            </summary>
            <div className="absolute right-0 z-30 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-4 text-sm shadow-card-hover">
              <p className="font-semibold text-ink">Notifications</p>
              <p className="mt-1 text-ink-soft">Nothing new. Alerts will appear here once the backend is connected.</p>
            </div>
          </details>

          <details className="relative">
            <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg p-1.5 hover:bg-slate-100">
              <UserCircle aria-hidden="true" className="h-7 w-7 text-brand-600" />
              <span className="hidden text-left text-sm leading-tight sm:block">
                <span className="block font-medium text-ink">{user.name}</span>
                <span className="block text-xs text-ink-soft">{roleLabels[user.role]}</span>
              </span>
              <span className="sr-only">Account menu</span>
            </summary>
            <div className="absolute right-0 z-30 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-4 text-sm shadow-card-hover">
              <p className="font-semibold text-ink">{user.name}</p>
              <p className="text-ink-soft">{roleLabels[user.role]}</p>
              {user.isDemo ? (
                <div className="mt-2">
                  <StatusBadge tone="demo">Demo user, not a real sign-in</StatusBadge>
                </div>
              ) : null}
              <Link href="/admin/login" className="mt-3 block text-brand-600 hover:underline">
                Sign-in page
              </Link>
            </div>
          </details>
        </header>

        <div id="admin-content" className="flex-1 px-4 py-6 sm:px-6">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-ink-soft">
              {crumbs.map((crumb, i) => (
                <li key={`${crumb.label}-${i}`} className="flex items-center gap-1">
                  {i > 0 ? <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" /> : null}
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:underline">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="font-medium text-ink">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          {children}
        </div>
      </div>
    </div>
  );
}
