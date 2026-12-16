import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Home from "../app/[locale]/page";
import Footer from "../components/Footer";
import { renderWithIntl } from "./test-utils";

describe.each(["en", "ne"] as const)("Home page (%s)", (locale) => {
  it("has one main heading and a heading per section", () => {
    renderWithIntl(<Home />, locale);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    // story, rooms intro, room, events, dining, services, discover, guests, final CTA
    expect(screen.getAllByRole("heading", { level: 2 }).length).toBeGreaterThanOrEqual(9);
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

describe("Home page sections", () => {
  it("shows Nepali text on the Nepali page", () => {
    renderWithIntl(<Home />, "ne");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("आतिथ्यको विरासत");
  });

  it("renders the availability form with required dates", () => {
    renderWithIntl(<Home />);
    expect(screen.getByLabelText("Check-in")).toBeRequired();
    expect(screen.getByLabelText("Check-out")).toBeRequired();
    expect(screen.getByRole("button", { name: "Check availability" })).toBeInTheDocument();
  });

  it("cycles through the room carousel", async () => {
    renderWithIntl(<Home />);
    const room = () => screen.getByRole("heading", { name: /Suite$|Twin$/ });
    expect(room()).toHaveTextContent("Pagoda Suite");
    await userEvent.click(screen.getByRole("button", { name: "Next room" }));
    expect(room()).toHaveTextContent("Business Suite");
    await userEvent.click(screen.getByRole("button", { name: "Next room" }));
    expect(room()).toHaveTextContent("Deluxe Twin");
    await userEvent.click(screen.getByRole("button", { name: "Next room" }));
    expect(room()).toHaveTextContent("Pagoda Suite");
    await userEvent.click(screen.getByRole("button", { name: "Previous room" }));
    expect(room()).toHaveTextContent("Deluxe Twin");
  });

  it("switches event halls with tabs", async () => {
    renderWithIntl(<Home />);
    const tabs = within(screen.getByRole("tablist")).getAllByRole("tab");
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    await userEvent.click(tabs[1]);
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    expect(tabs[0]).toHaveAttribute("aria-selected", "false");
  });
});

describe("Footer", () => {
  it("shows contact details and separate booking and enquiry links", () => {
    renderWithIntl(<Footer />);
    expect(screen.getByRole("link", { name: "info@yellowpagoda.com" })).toHaveAttribute(
      "href",
      "mailto:info@yellowpagoda.com",
    );
    const hrefs = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
    expect(hrefs).toContain("/book");
    expect(hrefs).toContain("/events/enquire");
  });
});
