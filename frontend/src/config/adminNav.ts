import {
  Compass,
  FolderOpen,
  HeartHandshake,
  Images,
  Info,
  LayoutDashboard,
  LayoutTemplate,
  PanelBottom,
  Phone,
  Search,
  Settings,
  SlidersHorizontal,
  UserCog,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface AdminNavItem {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  /** false = page not built yet; shown disabled so there are no broken links. */
  ready: boolean;
  /** Milestone in which the page is delivered (shown as a hint while not ready). */
  milestone?: string;
}

export interface AdminNavGroup {
  label: string;
  items: AdminNavItem[];
}

export const adminNav: AdminNavGroup[] = [
  {
    label: "Overview",
    items: [{ id: "dashboard", label: "Dashboard", href: "/admin", icon: LayoutDashboard, ready: true }],
  },
  {
    label: "Homepage",
    items: [
      { id: "slider", label: "Slider", href: "/admin/slider", icon: SlidersHorizontal, ready: false, milestone: "Milestone 3" },
      { id: "sections", label: "Homepage sections", href: "/admin/homepage", icon: LayoutTemplate, ready: false, milestone: "Milestone 4" },
    ],
  },
  {
    label: "Content",
    items: [
      { id: "about", label: "About us", href: "/admin/about", icon: Info, ready: false, milestone: "Milestone 4" },
      { id: "programs", label: "Programs", href: "/admin/programs", icon: HeartHandshake, ready: false, milestone: "Milestone 4" },
      { id: "gallery", label: "Gallery", href: "/admin/gallery", icon: Images, ready: false, milestone: "Milestone 5" },
      { id: "team", label: "Team", href: "/admin/team", icon: Users, ready: false, milestone: "Milestone 5" },
      { id: "contact", label: "Contact and social", href: "/admin/contact", icon: Phone, ready: false, milestone: "Milestone 5" },
      { id: "donation", label: "Donation info", href: "/admin/donation", icon: HeartHandshake, ready: false, milestone: "Milestone 5" },
    ],
  },
  {
    label: "Site",
    items: [
      { id: "navigation", label: "Navigation", href: "/admin/navigation", icon: Compass, ready: false, milestone: "Milestone 6" },
      { id: "footer", label: "Footer", href: "/admin/footer", icon: PanelBottom, ready: false, milestone: "Milestone 6" },
      { id: "seo", label: "SEO", href: "/admin/seo", icon: Search, ready: false, milestone: "Milestone 6" },
      { id: "media", label: "Media library", href: "/admin/media", icon: FolderOpen, ready: false, milestone: "Milestone 7" },
    ],
  },
  {
    label: "Administration",
    items: [
      { id: "users", label: "Users and roles", href: "/admin/users", icon: UserCog, ready: false, milestone: "Needs backend" },
      { id: "settings", label: "Website settings", href: "/admin/settings", icon: Settings, ready: false, milestone: "Needs backend" },
    ],
  },
];

export const allAdminNavItems: AdminNavItem[] = adminNav.flatMap((g) => g.items);
