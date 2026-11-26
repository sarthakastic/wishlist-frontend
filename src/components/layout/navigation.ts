import {
  Bookmark,
  CalendarHeart,
  Gift,
  HandCoins,
  House,
  Settings,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  /** Feature has no backend yet */
  comingSoon?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { href: "/dashboard", label: "Home", icon: House },
  { href: "/wishes", label: "My Wishes", icon: Sparkles },
  { href: "/contributions", label: "Contributions", icon: HandCoins, comingSoon: true },
  { href: "/occasions", label: "Occasions", icon: CalendarHeart, comingSoon: true },
  { href: "/secret-santa", label: "Secret Santa", icon: Gift, comingSoon: true },
  { href: "/saved", label: "Saved Wishes", icon: Bookmark, comingSoon: true },
  { href: "/settings", label: "Settings", icon: Settings },
];

/** Shown in the mobile bottom bar; the rest live in the drawer */
export const MOBILE_PRIMARY = [
  "/dashboard",
  "/wishes",
  "/contributions",
  "/secret-santa",
];

export function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

const TITLES: [prefix: string, title: string][] = [
  ["/wishes/new", "Create a wishlist"],
  ["/wishes/", "Wishlist"],
  ...NAV_ITEMS.map((item): [string, string] => [item.href, item.label]),
];

export function pageTitle(pathname: string | null) {
  if (!pathname) return "";
  return TITLES.find(([prefix]) => pathname.startsWith(prefix))?.[1] ?? "Wisho";
}
