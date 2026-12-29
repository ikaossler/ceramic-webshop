import { describe, it, expect } from "vitest";
import { calculateShipping } from "./shipping";

describe("calculateShipping", () => {
  it("ger 25 kr + 10 % av totalpriset för 5 varor", () => {
    // Arrange
    const totalItems = 5;
    const totalPrice = 200;

    // Act
    const result = calculateShipping(totalItems, totalPrice);

    // Assert: 25 + 10 % av 200 = 25 + 20 = 45
    expect(result).toBe(45);
  });

  it("tar betalt för frakt vid exakt 15 varor", () => {
    // Arrange
    const totalItems = 15;
    const totalPrice = 200;

    // Act
    const result = calculateShipping(totalItems, totalPrice);

    // Assert: frakten ska INTE vara gratis
    expect(result).not.toBe(0);
  });

  it("ger gratis frakt vid 16 varor", () => {
    // Arrange
    const totalItems = 16;
    const totalPrice = 200;

    // Act
    const result = calculateShipping(totalItems, totalPrice);

    // Assert: fler än 15 varor ger gratis frakt
    expect(result).toBe(0);
  });

  it("ger ingen frakt när varukorgen är tom", () => {
    // Arrange: tom varukorg
    const totalItems = 0;
    const totalPrice = 0;

    // Act
    const result = calculateShipping(totalItems, totalPrice);

    // Assert
    expect(result).toBe(0);
  });
});
