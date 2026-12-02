import { describe, expect, it } from "vitest";
import type { CartItem } from "@/lib/cart";
import { decodeBag, encodeBag, MAX_BAG_LINES, MAX_BAG_PARAM, MAX_BAG_QTY } from "@/lib/bag-transfer";

function item(overrides: Partial<CartItem> = {}): CartItem {
  return {
    id: "line-1",
    slug: "name-necklace",
    name: { en: "Name necklace", ar: "قلادة اسم" },
    art: {} as CartItem["art"],
    material: "gold" as CartItem["material"],
    unitPrice: 39,
    qty: 1,
    ...overrides,
  };
}

function encodeRaw(value: unknown): string {
  return Buffer.from(JSON.stringify(value)).toString("base64url");
}

describe("encodeBag / decodeBag", () => {
  it("returns an empty string for an empty bag", () => {
    expect(encodeBag([])).toBe("");
    expect(decodeBag("")).toEqual([]);
  });

  it("round-trips a personalized line, Arabic text included", () => {
    const encoded = encodeBag([item({ text: "ريم", qty: 2, size: 45, connection: "sides", charms: ["heart"], sizeKind: "chain" })]);
    expect(decodeBag(encoded)).toEqual([
      { slug: "name-necklace", material: "gold", qty: 2, text: "ريم", font: undefined, size: 45, connection: "sides", charms: ["heart"], sizeKind: "chain" },
    ]);
  });

  it("never carries prices or product names in the address", () => {
    const json = Buffer.from(encodeBag([item()]), "base64url").toString();
    expect(json).not.toContain("39");
    expect(json).not.toContain("Name necklace");
  });

  it("caps lines and quantities", () => {
    const many = Array.from({ length: MAX_BAG_LINES + 5 }, (_, i) => item({ id: `l${i}`, qty: 99 }));
    const decoded = decodeBag(encodeBag(many));
    expect(decoded).toHaveLength(MAX_BAG_LINES);
    expect(decoded.every((l) => l.qty === MAX_BAG_QTY)).toBe(true);
  });

  it("drops malformed or hostile input instead of throwing", () => {
    expect(decodeBag("%%%not-base64%%%")).toEqual([]);
    expect(decodeBag(encodeRaw({ not: "an array" }))).toEqual([]);
    expect(decodeBag("a".repeat(MAX_BAG_PARAM + 1))).toEqual([]);
    expect(
      decodeBag(
        encodeRaw([
          ["../../etc/passwd", "gold", 1],
          ["ok-slug", "gold; drop table", 1],
          ["ok-slug", "gold", 0],
          ["ok-slug", "gold", 1.5],
        ]),
      ),
    ).toEqual([]);
  });

  it("cleans optional fields it does not trust", () => {
    const [line] = decodeBag(encodeRaw([["ok-slug", "gold", 1, "x".repeat(50), "f".repeat(30), -3, "top", ["heart", "<script>"], "hat"]]));
    expect(line.text).toHaveLength(20);
    expect(line.font).toBeUndefined();
    expect(line.size).toBeUndefined();
    expect(line.connection).toBeUndefined();
    expect(line.charms).toEqual(["heart"]);
    expect(line.sizeKind).toBeUndefined();
  });
});
