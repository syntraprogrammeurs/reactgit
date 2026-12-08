import type { CartItem } from "../types/cart";
import type { Product } from "../types/product";

export type CartAction =
  | { type: "added"; product: Product }
  | { type: "quantityChanged"; productId: number; quantity: number }
  | { type: "removed"; productId: number }
  | { type: "cleared" };

function limitQuantity(quantity: number, stock: number): number {
  return Math.min(Math.max(quantity, 1), stock);
}

export function cartReducer(items: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case "added": {
      const existingItem = items.find(
        (item) => item.product.id === action.product.id,
      );

      if (existingItem === undefined) {
        return [...items, { product: action.product, quantity: 1 }];
      }

      return items.map((item) =>
        item.product.id === action.product.id
          ? {
              ...item,
              quantity: limitQuantity(item.quantity + 1, item.product.stock),
            }
          : item,
      );
    }

    case "quantityChanged": {
      return items.map((item) =>
        item.product.id === action.productId
          ? {
              ...item,
              quantity: limitQuantity(action.quantity, item.product.stock),
            }
          : item,
      );
    }

    case "removed": {
      return items.filter((item) => item.product.id !== action.productId);
    }

    case "cleared": {
      return [];
    }
  }
}
