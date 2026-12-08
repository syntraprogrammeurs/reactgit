import { useEffect, useReducer } from "react";
import type { ReactNode } from "react";
import type { Product } from "../types/product";
import { loadCart, saveCart } from "../utils/cartStorage";
import { getTotalInCents, getTotalQuantity } from "../utils/cartTotals";
import { CartContext } from "./CartContext";
import type { CartContextValue } from "./CartContext";
import { cartReducer } from "./cartReducer";

type CartProviderProps = {
  children: ReactNode;
};

function CartProvider({ children }: CartProviderProps) {
  const [items, dispatch] = useReducer(cartReducer, [], loadCart);
  const totalQuantity = getTotalQuantity(items);

  useEffect(() => {
    saveCart(items);
  }, [items]);

  useEffect(() => {
    document.title =
      totalQuantity > 0 ? `(${totalQuantity}) TECHSTORE` : "TECHSTORE";
  }, [totalQuantity]);

  const value: CartContextValue = {
    items,
    totalQuantity,
    totalInCents: getTotalInCents(items),
    addToCart: (product: Product) => dispatch({ type: "added", product }),
    changeQuantity: (productId: number, quantity: number) =>
      dispatch({ type: "quantityChanged", productId, quantity }),
    removeFromCart: (productId: number) =>
      dispatch({ type: "removed", productId }),
    clearCart: () => dispatch({ type: "cleared" }),
  };

  return <CartContext value={value}>{children}</CartContext>;
}

export default CartProvider;
