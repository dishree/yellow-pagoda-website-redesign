import { EVENT_ENQUIRY_HREF } from "./navigation";

export type HomeSection = {
  id: string;
  title: string;
  text: string;
  tone: "ivory" | "heritage" | "oxblood" | "sand";
  image?: { src: string; alt: string };
  actions: { label: string; href: string }[];
};

// Copy comes from the prototype. Confirm every fact with the hotel before launch.
export const HOME_SECTIONS: HomeSection[] = [
  {
    id: "welcome",
    title: "A Kathmandu original.",
    text: "Since 1971, Yellow Pagoda Hotel has been part of Kathmandu’s story, from our home in Kantipath.",
    tone: "ivory",
    actions: [{ label: "Discover our story", href: "/our-story" }],
  },
  {
    id: "stay",
    title: "Your own corner of Kathmandu.",
    text: "Our signature Pagoda Suite pairs a king-sized bedroom with an intimate seating area and a private jacuzzi.",
    tone: "heritage",
    image: { src: "/images/pagoda-suite.jpg", alt: "Pagoda Suite with seating area and jacuzzi" },
    actions: [{ label: "Explore all rooms", href: "/stay" }],
  },
  {
    id: "events",
    title: "An occasion worth gathering for.",
    text: "Weddings, family celebrations and conferences, with spaces and arrangements shaped around your occasion.",
    tone: "oxblood",
    image: { src: "/images/shashikala-smriti-hall.jpg", alt: "Shashikala Smriti Hall set with round tables" },
    actions: [
      { label: "View event spaces", href: "/events" },
      { label: "Enquire about an event", href: EVENT_ENQUIRY_HREF },
    ],
  },
  {
    id: "dining",
    title: "A generous table.",
    text: "Settle into Kailash Restaurant for multi-cuisine dining, shared conversation and a warm welcome.",
    tone: "ivory",
    image: { src: "/images/kailash-restaurant.jpg", alt: "Dining room at Kailash Restaurant" },
    actions: [{ label: "Discover dining", href: "/dining" }],
  },
  {
    id: "discover",
    title: "The city is on your doorstep.",
    text: "Find us in Kantipath, Jamal, with Durbar Marg and Thamel close at hand.",
    tone: "sand",
    actions: [{ label: "Explore Kathmandu", href: "/discover" }],
  },
];