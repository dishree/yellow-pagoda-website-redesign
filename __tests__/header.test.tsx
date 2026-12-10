import { fireEvent, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import Header from "../components/Header";
import { usePathname, useRouter } from "../i18n/navigation";
import { NAV_LINKS } from "../lib/navigation";
import en from "../messages/en.json";
import ne from "../messages/ne.json";
import { renderWithIntl } from "./test-utils";

describe("Header", () => {
  beforeEach(() => vi.mocked(usePathname).mockReturnValue("/"));

  it("links every section to its page, plus a Book Now button", () => {
    renderWithIntl(<Header />);
    for (const { key, href } of NAV_LINKS) {
      expect(screen.getByRole("link", { name: en.Nav.links[key] })).toHaveAttribute("href", href);
    }
    expect(screen.getByRole("link", { name: "Book Now" })).toHaveAttribute("href", "/book");
  });

  it("shows Nepali labels on the Nepali site", () => {
    renderWithIntl(<Header />, "ne");
    expect(screen.getByRole("link", { name: ne.Nav.links.stay })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: ne.Nav.bookNow })).toBeInTheDocument();
  });

  it("marks the current section, including its sub-pages", () => {
    vi.mocked(usePathname).mockReturnValue("/events/enquire");
    renderWithIntl(<Header />);
    expect(screen.getByRole("link", { name: "Events" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Stay" })).not.toHaveAttribute("aria-current");
  });

    it("changes language from the dropdown, staying on the same page", () => {
    const replace = vi.fn();
    vi.mocked(useRouter).mockReturnValue({ replace } as unknown as ReturnType<typeof useRouter>);
    vi.mocked(usePathname).mockReturnValue("/stay");
    renderWithIntl(<Header />);

    const select = screen.getByRole("combobox", { name: "Language" });
    expect(select).toHaveValue("en");

    fireEvent.change(select, { target: { value: "ne" } });
    expect(replace).toHaveBeenCalledWith("/stay", { locale: "ne" });
  });

  it("shows Nepali as the selected language on the Nepali site", () => {
    renderWithIntl(<Header />, "ne");
    expect(screen.getByRole("combobox", { name: "भाषा" })).toHaveValue("ne");
  });

  it("opens and closes the mobile menu", () => {
    renderWithIntl(<Header />);
    const toggle = screen.getByRole("button", { name: "Menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggle);
    expect(screen.getByRole("button", { name: "Close" })).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.getByRole("button", { name: "Menu" })).toHaveAttribute("aria-expanded", "false");
  });

  it.each(["Stay", "Yellow Pagoda Hotel home"])("closes the menu after choosing %s", (name) => {
    renderWithIntl(<Header />);
    fireEvent.click(screen.getByRole("button", { name: "Menu" }));
    fireEvent.click(screen.getByRole("link", { name }));
    expect(screen.getByRole("button", { name: "Menu" })).toHaveAttribute("aria-expanded", "false");
  });

  it("closes the menu on Escape but not on other keys", () => {
    renderWithIntl(<Header />);
    fireEvent.click(screen.getByRole("button", { name: "Menu" }));

    fireEvent.keyDown(screen.getByRole("navigation"), { key: "a" });
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("navigation"), { key: "Escape" });
    expect(screen.getByRole("button", { name: "Menu" })).toBeInTheDocument();
  });
});