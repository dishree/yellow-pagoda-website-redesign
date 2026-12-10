import { describe, expect, it } from "vitest";
import { routing } from "../i18n/routing";
import en from "../messages/en.json";
import ne from "../messages/ne.json";

type Tree = { [key: string]: string | Tree };

const flatten = (tree: Tree, prefix = ""): [string, string][] =>
  Object.entries(tree).flatMap(([key, value]) =>
    typeof value === "string"
      ? [[`${prefix}${key}`, value] as [string, string]]
      : flatten(value, `${prefix}${key}.`),
  );

const enEntries = flatten(en);
const neEntries = flatten(ne);

describe("i18n", () => {
  it("defaults to English and supports Nepali", () => {
    expect(routing.defaultLocale).toBe("en");
    expect(routing.locales).toEqual(["en", "ne"]);
  });

  it("has the same keys in both languages", () => {
    expect(neEntries.map(([key]) => key).sort()).toEqual(
      enEntries.map(([key]) => key).sort(),
    );
  });

  it("has no empty translations, and Nepali is written in Devanagari", () => {
    for (const [key, value] of neEntries) {
      expect(value.trim(), key).not.toBe("");
      expect(value, key).toMatch(/[\u0900-\u097F]/);
    }
  });
});