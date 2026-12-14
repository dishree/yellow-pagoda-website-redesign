import type { routing } from "../i18n/routing";

export type AppLocale = (typeof routing.locales)[number];
export type Localized = Record<AppLocale, string>;

export type Room = {
  slug: string;
  featured: boolean; // the first three show as large cards on /stay
  name: Localized;
  summary: Localized;
  image: string;
  features: Localized[];
  // Only add these once the hotel has confirmed them
  details?: { sizeSqm?: number; maxGuests?: number; beds?: Localized };
};

const text = (en: string, ne: string): Localized => ({ en, ne });

export function localize(value: Localized, locale: string): string {
  return value[locale as AppLocale] ?? value.en;
}

// Copy comes from the prototype. Confirm every fact with the hotel before launch.
export const ROOMS: Room[] = [
  {
    slug: "pagoda-suite",
    featured: true,
    name: text("Pagoda Suite", "प्यागोडा सुइट"),
    summary: text(
      "Our signature suite pairs a king-sized bedroom with an intimate seating area and a private jacuzzi.",
      "हाम्रो विशिष्ट सुइटमा किङ-साइज बेडरूम, आरामदायी बैठक क्षेत्र र निजी जकुजी छ।",
    ),
    image: "/images/rooms/pagoda-suite.jpg",
    features: [
      text("King-sized bedroom", "किङ-साइज बेडरूम"),
      text("Intimate seating area", "आरामदायी बैठक क्षेत्र"),
      text("Private jacuzzi", "निजी जकुजी"),
    ],
  },
  {
    slug: "business-suite",
    featured: true,
    name: text("Business Suite", "बिजनेस सुइट"),
    summary: text(
      "A suite with a separate living area and a workspace, for time away that balances business and rest.",
      "अलग बैठक क्षेत्र र काम गर्ने ठाउँसहितको सुइट, काम र आराम सन्तुलनमा राख्न चाहनेहरूका लागि।",
    ),
    image: "/images/rooms/business-suite.jpg",
    features: [
      text("Separate living area", "अलग बैठक क्षेत्र"),
      text("Workspace", "काम गर्ने ठाउँ"),
    ],
  },
  {
    slug: "deluxe-twin",
    featured: true,
    name: text("Deluxe Twin", "डीलक्स ट्विन"),
    summary: text(
      "Twin beds, city views and a workspace for your Kathmandu stay.",
      "ट्विन बेड, सहरको दृश्य र काम गर्ने ठाउँसहित, तपाईंको काठमाडौँ बसाइका लागि।",
    ),
    image: "/images/rooms/deluxe-twin.jpg",
    features: [
      text("Twin beds", "ट्विन बेड"),
      text("City views", "सहरको दृश्य"),
      text("Workspace", "काम गर्ने ठाउँ"),
    ],
  },
  {
    slug: "super-deluxe-triple",
    featured: false,
    name: text("Super Deluxe Triple", "सुपर डीलक्स ट्रिपल"),
    summary: text(
      "Discover the Super Deluxe Triple category at Yellow Pagoda Hotel. Contact reservations to confirm the bed configuration and occupancy for your party.",
      "यलो प्यागोडा होटलको सुपर डीलक्स ट्रिपल कोठा हेर्नुहोस्। तपाईंको समूहका लागि बेडको व्यवस्था र बस्न मिल्ने संख्या पुष्टि गर्न आरक्षण विभागलाई सम्पर्क गर्नुहोस्।",
    ),
    image: "/images/rooms/super-deluxe-triple.jpg",
    features: [],
  },
  {
    slug: "super-deluxe-twin",
    featured: false,
    name: text("Super Deluxe Twin", "सुपर डीलक्स ट्विन"),
    summary: text(
      "A twin-room option with Wi-Fi and a work area for a comfortable city stay.",
      "वाइफाइ र काम गर्ने ठाउँसहितको ट्विन कोठा, सहरमा आरामदायी बसाइका लागि।",
    ),
    image: "/images/rooms/super-deluxe-twin.jpg",
    features: [
      text("Twin room", "ट्विन कोठा"),
      text("Wi-Fi", "वाइफाइ"),
      text("Work area", "काम गर्ने ठाउँ"),
    ],
  },
  {
    slug: "super-deluxe-room",
    featured: false,
    name: text("Super Deluxe Room", "सुपर डीलक्स कोठा"),
    summary: text(
      "A king-sized bed, Wi-Fi and a workspace, in the heart of Kathmandu.",
      "काठमाडौँको मुटुमा किङ-साइज बेड, वाइफाइ र काम गर्ने ठाउँ।",
    ),
    image: "/images/rooms/super-deluxe-room.jpg",
    features: [
      text("King-sized bed", "किङ-साइज बेड"),
      text("Wi-Fi", "वाइफाइ"),
      text("Workspace", "काम गर्ने ठाउँ"),
    ],
  },
  {
    slug: "deluxe-room",
    featured: false,
    name: text("Deluxe Room", "डीलक्स कोठा"),
    summary: text(
      "Explore the Deluxe Room category. The hotel team can advise on the best room configuration for your visit.",
      "डीलक्स कोठा हेर्नुहोस्। तपाईंको बसाइका लागि उपयुक्त कोठाको व्यवस्थाबारे होटलका कर्मचारीले सल्लाह दिन सक्छन्।",
    ),
    image: "/images/rooms/deluxe-room.jpg",
    features: [],
  },
];

export function getRoom(slug: string): Room | undefined {
  return ROOMS.find((room) => room.slug === slug);
}