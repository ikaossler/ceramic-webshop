import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { fetchProducts } from "./productService";
import { calculateShipping } from "../utils/shipping";
import { applyMondayDiscount } from "../utils/discounts";

// Låtsasprodukter som vår mockade "server" svarar med
const mockProducts = [
  { id: 1, name: "Mugg", price: 150, category: "drinkware" },
  { id: 2, name: "Tallrik", price: 200, category: "dinnerware" },
];

describe("Produkter från API:t", () => {
  let fetchMock;

  beforeEach(() => {
    // Byt ut fetch mot en låtsasversion som svarar med våra produkter
    fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockProducts),
    });
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    // Återställ allt efter varje test
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("hämtar produkter och räknar ut frakten för dem", async () => {
    // Act: hämta produkterna
    const products = await fetchProducts("/products.json");

    // Räkna ut antal och totalpris
    const totalItems = products.length;
    const totalPrice = products.reduce((sum, p) => sum + p.price, 0);
    const shipping = calculateShipping(totalItems, totalPrice);

    // Assert
    expect(fetchMock).toHaveBeenCalledWith("/products.json");
    expect(totalPrice).toBe(350);
    expect(shipping).toBe(60); // 25 + 10 % av 350 = 25 + 35 = 60
  });

  it("drar av måndagsrabatt på produkter från API:t", async () => {
    // Arrange: låtsas att det är måndag kl. 09:00
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-14T09:00:00"));

    // Act
    const products = await fetchProducts("/products.json");
    const totalPrice = products.reduce((sum, p) => sum + p.price, 0);
    const discounted = applyMondayDiscount(totalPrice);

    // Assert: 350 - 10 % = 315
    expect(discounted).toBeCloseTo(315);
  });

  it("kastar ett fel när servern svarar med status 500", async () => {
    // Arrange: låt den låtsade servern svara med ett fel
    fetchMock.mockResolvedValue({ ok: false, status: 500 });

    // Act + Assert
    await expect(fetchProducts("/products.json")).rejects.toThrow("status 500");
  });
});
