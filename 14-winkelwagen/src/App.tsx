import { useState } from "react";
import Cart from "./components/Cart";
import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import { products } from "./data/products";
import type { CartItem } from "./types/cart";
import type { Product } from "./types/product";
import { getTotalQuantity } from "./utils/cartTotals";

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const totalQuantity = getTotalQuantity(cartItems);

  function changeQuantity(productId: number, quantity: number) {
    setCartItems(
      cartItems.map((item) => {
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
    const existingItem = cartItems.find(
      (item) => item.product.id === product.id,
    );

    if (existingItem === undefined) {
      setCartItems([...cartItems, { product, quantity: 1 }]);
      return;
    }

    changeQuantity(product.id, existingItem.quantity + 1);
  }

  function removeFromCart(productId: number) {
    setCartItems(cartItems.filter((item) => item.product.id !== productId));
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header cartCount={totalQuantity} />
      <main className="mx-auto grid max-w-6xl gap-8 px-4 py-8 lg:grid-cols-[1fr_320px]">
        <section>
          <h1 className="mb-6 text-2xl font-bold text-slate-900">
            Onze producten
          </h1>
          <ProductGrid products={products} onAddToCart={addToCart} />
        </section>
        <Cart
          items={cartItems}
          onChangeQuantity={changeQuantity}
          onRemove={removeFromCart}
        />
      </main>
    </div>
  );
}

export default App;
