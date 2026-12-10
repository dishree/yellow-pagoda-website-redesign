import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "../app/page";
import { HOME_SECTIONS } from "../lib/home-content";

describe("Home page", () => {
  it("has one main heading and a heading per section", () => {
    render(<Home />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(HOME_SECTIONS.length);
  });

  it("keeps room booking and event enquiry separate", () => {
    render(<Home />);
    expect(screen.getByRole("link", { name: "Reserve your stay" })).toHaveAttribute("href", "/book");
    expect(screen.getByRole("link", { name: "Enquire about an event" })).toHaveAttribute(
      "href",
      "/events/enquire",
    );
  });

  it("gives every image descriptive alt text", () => {
    render(<Home />);
    for (const img of screen.getAllByRole("img")) {
      expect(img.getAttribute("alt")).not.toBe("");
    }
  });
});