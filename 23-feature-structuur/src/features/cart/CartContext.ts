import { createContext } from "react";
import type { CartItem } from "./types";
import type { Product } from "../products/types";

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
