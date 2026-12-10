import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "../app/[locale]/page";
import { HOME_SECTIONS } from "../lib/home-content";
import { renderWithIntl } from "./test-utils";

describe.each(["en", "ne"] as const)("Home page (%s)", (locale) => {
  it("has one main heading and a heading per section", () => {
    renderWithIntl(<Home />, locale);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(HOME_SECTIONS.length);
  });

  it("keeps room booking and event enquiry as separate links", () => {
    renderWithIntl(<Home />, locale);
    const hrefs = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
    expect(hrefs).toContain("/book");
    expect(hrefs).toContain("/events/enquire");
  });

  it("gives every image alt text", () => {
    renderWithIntl(<Home />, locale);
    for (const img of screen.getAllByRole("img")) {
      expect(img.getAttribute("alt")).toBeTruthy();
    }
  });
});

it("shows Nepali text on the Nepali page", () => {
  renderWithIntl(<Home />, "ne");
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("आतिथ्यको");
});