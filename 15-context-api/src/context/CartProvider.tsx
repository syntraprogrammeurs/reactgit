import { useState } from "react";
import type { ReactNode } from "react";
import type { CartItem } from "../types/cart";
import type { Product } from "../types/product";
import { getTotalInCents, getTotalQuantity } from "../utils/cartTotals";
import { CartContext } from "./CartContext";
import type { CartContextValue } from "./CartContext";

type CartProviderProps = {
  children: ReactNode;
};

function CartProvider({ children }: CartProviderProps) {
  const [items, setItems] = useState<CartItem[]>([]);

  function changeQuantity(productId: number, quantity: number) {
    setItems(
      items.map((item) => {
        if (item.product.id !== productId) {
          return item;
        }
        const allowedQuantity = Math.min(
          Math.max(quantity, 1),
          item.product.stock,
        );
        return { ...item, quantity: allowedQuantity };
      }),
    );
  }

  function addToCart(product: Product) {
    const existingItem = items.find((item) => item.product.id === product.id);

    if (existingItem === undefined) {
      setItems([...items, { product, quantity: 1 }]);
      return;
    }

    changeQuantity(product.id, existingItem.quantity + 1);
  }

  function removeFromCart(productId: number) {
    setItems(items.filter((item) => item.product.id !== productId));
  }

  const value: CartContextValue = {
    items,
    totalQuantity: getTotalQuantity(items),
    totalInCents: getTotalInCents(items),
    addToCart,
    changeQuantity,
    removeFromCart,
  };

  return <CartContext value={value}>{children}</CartContext>;
}

export default CartProvider;
