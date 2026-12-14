import { screen } from "@testing-library/react";
import { Suspense } from "react";
import { describe, expect, it, vi } from "vitest";
import RoomPage, { generateMetadata, generateStaticParams } from "../app/[locale]/stay/[slug]/page";
import RoomDetail from "../components/RoomDetail";
import RoomPageContent from "../components/RoomPageContent";
import { getRoom, ROOMS, type Room } from "../lib/rooms";
import { renderWithIntl } from "./test-utils";

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NOT_FOUND");
  },
}));
vi.mock("next-intl/server", () => ({
  getTranslations: async ({ namespace }: { namespace: string }) =>
    (key: string, values?: { name: string }) =>
      `${namespace}.${key}${values ? `:${values.name}` : ""}`,
}));

type PageArgs = Parameters<typeof RoomPage>[0];
const args = (slug: string) =>
  ({ params: Promise.resolve({ locale: "en", slug }) }) as unknown as PageArgs;

describe("Room page", () => {
  it("builds a page for every room", () => {
    expect(generateStaticParams()).toEqual(ROOMS.map(({ slug }) => ({ slug })));
  });

  it("reads the URL inside a Suspense boundary", () => {
    expect(RoomPage(args("pagoda-suite")).type).toBe(Suspense);
  });

  it("shows the room, its features and a way to book", async () => {
    renderWithIntl(await RoomPageContent(args("pagoda-suite")));
    expect(screen.getByRole("heading", { level: 1, name: "Pagoda Suite" })).toBeInTheDocument();
    expect(screen.getByText(/Private jacuzzi/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Check dates" })).toHaveAttribute("href", "/book");
  });

  it("keeps event enquiries separate from room booking", async () => {
    renderWithIntl(await RoomPageContent(args("deluxe-room")));
    expect(screen.getByRole("link", { name: "Plan an event" })).toHaveAttribute(
      "href",
      "/events/enquire",
    );
  });

  it("says details are to be confirmed when the hotel hasn't confirmed them", async () => {
    renderWithIntl(await RoomPageContent(args("deluxe-room")));
    expect(screen.getByText(/to be confirmed/)).toBeInTheDocument();
  });

  it("shows confirmed details when they exist", () => {
    const room: Room = {
      ...getRoom("deluxe-room")!,
      details: { sizeSqm: 28, maxGuests: 2, beds: { en: "One king bed", ne: "एउटा किङ बेड" } },
    };
    renderWithIntl(<RoomDetail room={room} />);
    expect(screen.getByText("28 m²")).toBeInTheDocument();
    expect(screen.getByText("2 guests")).toBeInTheDocument();
    expect(screen.getByText("One king bed")).toBeInTheDocument();
    expect(screen.queryByText(/to be confirmed/)).not.toBeInTheDocument();
  });

  it("returns not found for an unknown room", async () => {
    await expect(RoomPageContent(args("nope"))).rejects.toThrow("NOT_FOUND");
  });

  it("sets the page title from the room name", async () => {
    const known = await generateMetadata(args("pagoda-suite") as never);
    expect(known.title).toBe("Stay.roomMetaTitle:Pagoda Suite");
    expect(await generateMetadata(args("nope") as never)).toEqual({});
  });
});