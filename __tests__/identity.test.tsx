import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ButtonLink from "../components/ButtonLink";

describe("visual identity", () => {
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
});