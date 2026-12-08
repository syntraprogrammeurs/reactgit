import { describe, expect, it } from "vitest";
import type { Product } from "../products/types";
import { cartReducer } from "./cartReducer";

const mouse: Product = {
  id: 1,
  name: "Gaming Mouse",
  category: "Muizen",
  categoryId: 1,
  priceInCents: 4999,
  image: "/images/gaming-mouse.svg",
  stock: 2,
};

describe("cartReducer", () => {
  it("voegt een nieuw product toe met aantal 1", () => {
    const result = cartReducer([], { type: "added", product: mouse });

    expect(result).toEqual([{ product: mouse, quantity: 1 }]);
  });

  it("verhoogt het aantal wanneer het product al in de winkelwagen zit", () => {
    const start = [{ product: mouse, quantity: 1 }];

    const result = cartReducer(start, { type: "added", product: mouse });

    expect(result[0].quantity).toBe(2);
  });

  it("gaat nooit boven de voorraad", () => {
    const start = [{ product: mouse, quantity: 2 }];

    const result = cartReducer(start, { type: "added", product: mouse });

    expect(result[0].quantity).toBe(2);
  });

  it("wijzigt de oorspronkelijke lijst niet", () => {
    const start = [{ product: mouse, quantity: 1 }];

    cartReducer(start, { type: "added", product: mouse });

    expect(start[0].quantity).toBe(1);
  });

  it("verwijdert een product", () => {
    const start = [{ product: mouse, quantity: 1 }];

    const result = cartReducer(start, { type: "removed", productId: 1 });

    expect(result).toEqual([]);
  });

  it("maakt de winkelwagen leeg", () => {
    const start = [{ product: mouse, quantity: 2 }];

    expect(cartReducer(start, { type: "cleared" })).toEqual([]);
  });
});
