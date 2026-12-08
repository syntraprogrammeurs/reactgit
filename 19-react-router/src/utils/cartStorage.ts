import type { CartItem } from "../types/cart";

const STORAGE_KEY = "techstore-cart";

export function loadCart(): CartItem[] {
  try {
    const savedText = localStorage.getItem(STORAGE_KEY);

    if (savedText === null) {
      return [];
    }

    const savedItems: unknown = JSON.parse(savedText);
    return Array.isArray(savedItems) ? (savedItems as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Opslaan lukt niet, bijvoorbeeld in een privévenster. De winkelwagen blijft wel werken.
  }
}
