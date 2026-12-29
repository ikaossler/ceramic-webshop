import { describe, it, expect } from "vitest";
import { applyMondayDiscount } from "./discounts";

describe("applyMondayDiscount", () => {
  it("ger 10% rabatt på en måndag före kl 10", () => {
    // Arrange
    const total = 200;
    const date = new Date("2026-12-14T09:59:00");

    // Act
    const result = applyMondayDiscount(total, date);

    // Assert: 200 - 10 % = 180
    expect(result).toBe(180);
  });

  it("ger ingen rabatt på en måndag kl. 10.00", () => {
    // Arrange: måndag kl. 10:00, precis när rabatten slutar
    const total = 200;
    const date = new Date("2026-12-14T10:00:00");

    // Act
    const result = applyMondayDiscount(total, date);

    // Assert: priset ska vara oförändrat
    expect(result).toBe(200);
  });
});
