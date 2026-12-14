import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import StayPage, { generateMetadata } from "../app/[locale]/stay/page";
import { ROOMS } from "../lib/rooms";
import { renderWithIntl } from "./test-utils";

vi.mock("next-intl/server", () => ({
  getTranslations: async ({ namespace }: { namespace: string }) => (key: string) =>
    `${namespace}.${key}`,
}));

describe("Stay page", () => {
  it("lists every room category with a link to its page", () => {
    renderWithIntl(<StayPage />);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(ROOMS.length);
    for (const room of ROOMS) {
        expect(
        screen.getByRole("link", { name: new RegExp(`: ${room.name.en}$`) }),
      ).toHaveAttribute("href", `/stay/${room.slug}`);
    }
  });

  it("has one main heading and the room count", () => {
    renderWithIntl(<StayPage />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByText(/7 room categories/)).toBeInTheDocument();
  });

  it("shows Nepali room names on the Nepali site", () => {
    renderWithIntl(<StayPage />, "ne");
    expect(screen.getByRole("heading", { level: 3, name: "प्यागोडा सुइट" })).toBeInTheDocument();
  });

  it("sets the page title and description", async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({ locale: "en" }),
    } as unknown as Parameters<typeof generateMetadata>[0]);
    expect(metadata).toEqual({ title: "Stay.metaTitle", description: "Stay.metaDescription" });
  });
});