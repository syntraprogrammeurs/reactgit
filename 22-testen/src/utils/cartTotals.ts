import type { CartItem } from "../types/cart";

export function getTotalQuantity(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.quantity, 0);
}

export function getTotalInCents(items: CartItem[]): number {
  return items.reduce(
    (total, item) => total + item.product.priceInCents * item.quantity,
    0,
  );
}
