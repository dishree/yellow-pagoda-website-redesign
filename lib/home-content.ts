import { EVENT_ENQUIRY_HREF } from "./navigation";

export type HomeSection = {
  id: "welcome" | "stay" | "events" | "dining" | "discover";
  tone: "ivory" | "heritage" | "oxblood" | "sand";
  imageSrc?: string;
  actions: { id: string; href: string }[];
};

export const HOME_SECTIONS: HomeSection[] = [
  { id: "welcome", tone: "ivory", actions: [{ id: "story", href: "/our-story" }] },
  {
    id: "stay",
    tone: "heritage",
    imageSrc: "/images/rooms/pagoda-suite.jpg",
    actions: [{ id: "rooms", href: "/stay" }],
  },
  {
    id: "events",
    tone: "oxblood",
    imageSrc: "/images/shashikala-smriti-hall.jpg",
    actions: [
      { id: "spaces", href: "/events" },
      { id: "enquire", href: EVENT_ENQUIRY_HREF },
    ],
  },
  {
    id: "dining",
    tone: "ivory",
    imageSrc: "/images/kailash-restaurant.jpg",
    actions: [{ id: "dining", href: "/dining" }],
  },
  {
    id: "discover",
    tone: "sand",
    actions: [{ id: "explore", href: "/discover" }],
  },
];