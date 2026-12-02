import { describe, expect, it } from "vitest";
import { formatMoney, formatPrice } from "@/lib/format";
import { addDays, beirutDayStart, fromLocalInput, isLive, money, monthStart, prettyPhone, toLocalInput, weekStart } from "@/lib/admin/format";

describe("storefront prices", () => {
  it("shows whole dollars without decimals", () => {
    expect(formatPrice(39)).toBe("$39");
    expect(formatPrice(12.5)).toBe("$12.50");
  });

  it("always shows two decimals for money totals", () => {
    expect(formatMoney(5)).toBe("$5.00");
    expect(formatMoney(0.1 + 0.2)).toBe("$0.30");
  });
});

describe("admin money (cents)", () => {
  it("formats cents, including negatives and missing values", () => {
    expect(money(1250)).toBe("$12.50");
    expect(money(3900)).toBe("$39");
    expect(money(-500)).toBe("-$5");
    expect(money(null)).toBe("$0");
  });
});

describe("dates", () => {
  it("moves across month and year boundaries", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2026-03-01", -1)).toBe("2026-02-28");
  });

  it("finds the Monday of the week and the first of the month", () => {
    expect(weekStart("2026-12-02")).toBe("2026-11-30"); // Wednesday -> Monday
    expect(weekStart("2026-12-06")).toBe("2026-11-30"); // Sunday -> previous Monday
    expect(monthStart("2026-12-17")).toBe("2026-12-01");
  });

  it("starts a Beirut day at the right UTC moment in winter and summer", () => {
    expect(beirutDayStart("2026-12-02")).toBe("2026-12-01T22:00:00.000Z"); // UTC+2
    expect(beirutDayStart("2026-07-15")).toBe("2026-07-14T21:00:00.000Z"); // UTC+3
  });

  it("round-trips datetime-local values typed in Beirut time", () => {
    const iso = fromLocalInput("2026-12-02T14:30");
    expect(iso).toBe("2026-12-02T12:30:00.000Z");
    expect(toLocalInput(iso)).toBe("2026-12-02T14:30");
    expect(fromLocalInput("not a date")).toBeNull();
    expect(toLocalInput(null)).toBe("");
  });
});

describe("prettyPhone", () => {
  it("groups Lebanese numbers for reading", () => {
    expect(prettyPhone("+9613123456")).toBe("+961 3 123 456");
    expect(prettyPhone("+96170123456")).toBe("+961 70 123 456");
    expect(prettyPhone("+33612345678")).toBe("+33612345678");
    expect(prettyPhone(null)).toBe("No phone yet");
  });
});

describe("isLive", () => {
  const past = new Date(Date.now() - 60_000).toISOString();
  const future = new Date(Date.now() + 60_000).toISOString();

  it("is live only when active and inside its window", () => {
    expect(isLive(true, null, null)).toBe(true);
    expect(isLive(true, past, future)).toBe(true);
    expect(isLive(false, null, null)).toBe(false);
    expect(isLive(true, future, null)).toBe(false);
    expect(isLive(true, null, past)).toBe(false);
  });
});
