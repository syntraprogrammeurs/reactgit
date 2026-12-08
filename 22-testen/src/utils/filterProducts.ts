import type { Product } from "../types/product";

export type SortOption = "name" | "priceLow" | "priceHigh";

export type ProductFilterValues = {
  searchTerm: string;
  category: string;
  sortBy: SortOption;
};

export const defaultFilterValues: ProductFilterValues = {
  searchTerm: "",
  category: "",
  sortBy: "name",
};

export function getCategories(products: Product[]): string[] {
  return [...new Set(products.map((product) => product.category))].toSorted();
}

export function filterProducts(
  products: Product[],
  filters: ProductFilterValues,
): Product[] {
  const searchTerm = filters.searchTerm.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm);
    const matchesCategory =
      filters.category === "" || product.category === filters.category;

    return matchesSearch && matchesCategory;
  });

  return filtered.toSorted((first, second) => {
    if (filters.sortBy === "priceLow") {
      return first.priceInCents - second.priceInCents;
    }

    if (filters.sortBy === "priceHigh") {
      return second.priceInCents - first.priceInCents;
    }

    return first.name.localeCompare(second.name, "nl");
  });
}
