import { describe, expect, it } from "vitest";
import { normalizePhone, staffAuthEmail } from "@/lib/phone";

describe("normalizePhone", () => {
  it("adds +961 to Lebanese numbers typed without a country code", () => {
    expect(normalizePhone("03 123 456")).toBe("+9613123456");
    expect(normalizePhone("70123456")).toBe("+96170123456");
  });

  it("keeps numbers that already have a country code", () => {
    expect(normalizePhone("+961 70 123 456")).toBe("+96170123456");
    expect(normalizePhone("0096170123456")).toBe("+96170123456");
    expect(normalizePhone("96170123456")).toBe("+96170123456");
    expect(normalizePhone("+33 6 12 34 56 78")).toBe("+33612345678");
  });

  it("rejects empty or impossible input", () => {
    expect(normalizePhone("")).toBeNull();
    expect(normalizePhone("abc")).toBeNull();
    expect(normalizePhone("+0123456789")).toBeNull();
    expect(normalizePhone("+1234567890123456789")).toBeNull();
  });
});

describe("staffAuthEmail", () => {
  it("builds the internal login address from the digits only", () => {
    expect(staffAuthEmail("+96170123456")).toBe("96170123456@staff.livrelb.local");
  });
});
