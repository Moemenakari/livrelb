import { describe, expect, it } from "vitest";
import { hmac, same } from "@/lib/security/sign";

describe("hmac", () => {
  it("is deterministic, URL-safe and key-dependent", async () => {
    const a = await hmac("customer:42", "key-one");
    expect(a).toBe(await hmac("customer:42", "key-one"));
    expect(a).toMatch(/^[A-Za-z0-9_-]+$/);
    expect(a).not.toBe(await hmac("customer:42", "key-two"));
    expect(a).not.toBe(await hmac("customer:43", "key-one"));
  });
});

describe("same", () => {
  it("compares strings exactly", () => {
    expect(same("abc", "abc")).toBe(true);
    expect(same("abc", "abd")).toBe(false);
    expect(same("abc", "abcd")).toBe(false);
  });
});
