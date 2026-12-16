import { ROOMS, type Localized } from "./rooms";

export type NavKey = "home" | "stay" | "dining" | "events" | "discover" | "story" | "contact";
export type MenuItem = { href: string; label: Localized };
export type NavLink = { key: NavKey; href: string; menu?: MenuItem[] };

export const NAV_LINKS: NavLink[] = [
  { key: "home", href: "/" },
  {
    key: "stay",
    href: "/stay",
    menu: ROOMS.map(({ slug, name }) => ({ href: `/stay/${slug}`, label: name })),
  },
  { key: "dining", href: "/dining" },
  // Later: add a `menu` listing the event halls here
  { key: "events", href: "/events" },
  { key: "discover", href: "/discover" },
  { key: "story", href: "/our-story" },
  { key: "contact", href: "/contact" },
];

// Room booking and event enquiry are deliberately separate journeys.
export const BOOKING_HREF = "/book";
export const EVENT_ENQUIRY_HREF = "/events/enquire";

// True on the page itself and on its sub-pages (/stay/deluxe-room counts as Stay)
export function isActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}