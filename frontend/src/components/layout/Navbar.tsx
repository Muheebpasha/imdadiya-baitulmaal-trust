"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, HeartHandshake } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { navItems, payNowItem, siteConfig } from "@/config/site";
import { cn, isActivePath } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  // The menu is only "open" for the route it was opened on, so navigating closes it without an effect.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenOn(null);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <nav
      aria-label="Primary"
      className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-6 lg:px-8"
    >
      <Link href="/" className="flex min-w-0 items-center gap-3" aria-label={`${siteConfig.name} — home`}>
        <BrandLogo size={48} priority className="h-11 w-11 shrink-0 sm:h-12 sm:w-12" />
        <span className="hidden min-w-0 leading-tight sm:block">
          <span className="block truncate font-display text-base font-extrabold text-brand-800">{siteConfig.name}</span>
          <span className="block text-xs font-medium text-ink-soft">Reg. No: {siteConfig.registrationNumber}</span>
        </span>
      </Link>

      {/* Desktop */}
      <ul className="hidden items-center gap-1 lg:flex">
        {navItems.map((item) => {
          const active = isActivePath(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                  active ? "text-brand-700" : "text-ink-soft hover:text-brand-700",
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-4 -bottom-0.5 h-0.5 origin-left rounded-full bg-leaf-500 transition-transform duration-300",
                    active ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </Link>
            </li>
          );
        })}
        <li className="ml-3">
          <Button href={payNowItem.href} variant="pay" size="sm" className="animate-pulse-soft">
            <HeartHandshake className="h-4 w-4" aria-hidden="true" />
            {payNowItem.label}
          </Button>
        </li>
      </ul>

      {/* Mobile: hamburger + Pay Now */}
      <div className="flex items-center gap-2 lg:hidden">
        <Button href={payNowItem.href} variant="pay" size="sm">
          {payNowItem.label}
        </Button>
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpenOn(open ? null : pathname)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-100 text-brand-800 transition-colors hover:bg-brand-50"
        >
          {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="animate-fade-in absolute inset-x-0 top-full border-t border-brand-100 bg-white shadow-card-hover lg:hidden"
      >
        <ul className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">
          {navItems.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpenOn(null)}
                  className={cn(
                    "flex min-h-12 items-center rounded-xl px-4 text-base font-semibold transition-colors",
                    active ? "bg-brand-50 text-brand-700 ring-1 ring-brand-100" : "text-ink hover:bg-brand-50",
                  )}
                >
                  {active && <span aria-hidden="true" className="mr-3 h-5 w-1 rounded-full bg-leaf-500" />}
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
