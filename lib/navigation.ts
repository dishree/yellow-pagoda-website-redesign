export const NAV_LINKS = [
  { key: "home", href: "/" },
  { key: "stay", href: "/stay" },
  { key: "dining", href: "/dining" },
  { key: "events", href: "/events" },
  { key: "discover", href: "/discover" },
  { key: "story", href: "/our-story" },
  { key: "contact", href: "/contact" },
] as const;

// Room booking and event enquiry are deliberately separate journeys.
export const BOOKING_HREF = "/book";
export const EVENT_ENQUIRY_HREF = "/events/enquire";

// True on the page itself and on its sub-pages (/events/enquire counts as Events)
export function isActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}