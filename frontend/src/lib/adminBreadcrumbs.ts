import { allAdminNavItems } from "@/config/adminNav";

export interface Crumb {
  label: string;
  href?: string;
}

const titleCase = (s: string) => s.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase());

/** Builds breadcrumbs for an /admin path. The last crumb has no href. */
export function buildBreadcrumbs(pathname: string): Crumb[] {
  const crumbs: Crumb[] = [{ label: "Admin", href: "/admin" }];
  const segments = pathname.split("/").filter(Boolean).slice(1); // drop "admin"
  let href = "/admin";
  segments.forEach((segment, index) => {
    href += `/${segment}`;
    const known = allAdminNavItems.find((i) => i.href === href);
    crumbs.push({ label: known?.label ?? titleCase(segment), href: index === segments.length - 1 ? undefined : href });
  });
  if (segments.length === 0) crumbs[0] = { label: "Dashboard" };
  return crumbs;
}
