import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import type { CartContextValue } from "../context/CartContext";

export function useCart(): CartContextValue {
  const cart = useContext(CartContext);

  if (cart === null) {
    throw new Error("useCart moet binnen een CartProvider gebruikt worden.");
  }

  return cart;
}
