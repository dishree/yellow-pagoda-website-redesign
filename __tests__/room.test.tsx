import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getRoom, localize, ROOMS } from "../lib/rooms";

const DEVANAGARI = /[\u0900-\u097F]/;

describe("rooms data", () => {
  it("has seven rooms with unique slugs", () => {
    expect(ROOMS).toHaveLength(7);
    expect(new Set(ROOMS.map((room) => room.slug)).size).toBe(ROOMS.length);
  });

  it.each(ROOMS)("$slug has English and Nepali text", (room) => {
    for (const text of [room.name, room.summary, ...room.features]) {
      expect(text.en.trim()).not.toBe("");
      expect(text.ne).toMatch(DEVANAGARI);
    }
  });

  it.each(ROOMS)("$slug has its photo in public/", (room) => {
    expect(existsSync(path.join(process.cwd(), "public", room.image))).toBe(true);
  });

  it("finds a room by slug, or returns undefined", () => {
    expect(getRoom("pagoda-suite")?.name.en).toBe("Pagoda Suite");
    expect(getRoom("nope")).toBeUndefined();
  });

  it("falls back to English for an unknown language", () => {
    const room = getRoom("pagoda-suite")!;
    expect(localize(room.name, "ne")).toBe("प्यागोडा सुइट");
    expect(localize(room.name, "fr")).toBe("Pagoda Suite");
  });
});