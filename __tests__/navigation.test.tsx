import { describe, expect, it } from "vitest";
import { isActive } from "../lib/navigation";

describe("isActive", () => {
  it("matches the page itself and its sub-pages", () => {
    expect(isActive("/events", "/events")).toBe(true);
    expect(isActive("/events/enquire", "/events")).toBe(true);
  });

  it("does not match other pages, even with a similar start", () => {
    expect(isActive("/eventsx", "/events")).toBe(false);
    expect(isActive("/", "/stay")).toBe(false);
  });
});