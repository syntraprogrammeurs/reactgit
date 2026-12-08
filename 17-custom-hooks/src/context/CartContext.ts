import { createContext } from "react";
import type { CartItem } from "../types/cart";
import type { Product } from "../types/product";

export type CartContextValue = {
  items: CartItem[];
  totalQuantity: number;
  totalInCents: number;
  addToCart: (product: Product) => void;
  changeQuantity: (productId: number, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
};

export const CartContext = createContext<CartContextValue | null>(null);
