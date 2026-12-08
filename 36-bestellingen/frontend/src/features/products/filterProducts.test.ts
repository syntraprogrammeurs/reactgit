import { describe, expect, it } from "vitest";
import { products } from "../../test/fixtures";
import { defaultFilterValues, filterProducts } from "./filterProducts";

describe("filterProducts", () => {
  it("toont alle producten zonder filters", () => {
    const result = filterProducts(products, defaultFilterValues);

    expect(result).toHaveLength(products.length);
  });

  it("zoekt zonder rekening te houden met hoofdletters", () => {
    const result = filterProducts(products, {
      ...defaultFilterValues,
      searchTerm: "MOUSE",
    });

    expect(result.map((product) => product.name)).toEqual(["Gaming Mouse"]);
  });

  it("sorteert van goedkoop naar duur", () => {
    const result = filterProducts(products, {
      ...defaultFilterValues,
      sortBy: "priceLow",
    });

    expect(result[0].name).toBe("USB-C Hub");
    expect(result.at(-1)?.name).toBe("Gaming Laptop");
  });

  it("geeft een lege lijst wanneer niets overeenkomt", () => {
    const result = filterProducts(products, {
      ...defaultFilterValues,
      searchTerm: "koelkast",
    });

    expect(result).toEqual([]);
  });
});
