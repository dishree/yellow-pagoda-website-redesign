import { render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import RootLayout from "../app/layout";
import Home from "../app/page";
import ButtonLink from "../components/ButtonLink";

vi.mock("next/font/google", () => ({
  Cormorant_Garamond: () => ({ variable: "serif-font" }),
  DM_Sans: () => ({ variable: "sans-font" }),
}));
// Needed from YP-003, when the layout gains the nav bar
vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

describe("visual identity", () => {
  it("applies the brand fonts and a skip link", () => {
    const html = renderToStaticMarkup(
      <RootLayout params={Promise.resolve({})}>Content</RootLayout>,
    );
    expect(html).toContain("serif-font sans-font");
    expect(html).toContain("Skip to content");
  });

  it("styles buttons dark by default, or gold", () => {
    render(
      <>
        <ButtonLink href="/a">Dark</ButtonLink>
        <ButtonLink href="/b" variant="gold">Gold</ButtonLink>
      </>,
    );
    expect(screen.getByRole("link", { name: "Dark" })).toHaveClass("bg-heritage");
    expect(screen.getByRole("link", { name: "Gold" })).toHaveClass("bg-gold");
  });

  it("renders a main heading on the home page", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });
});