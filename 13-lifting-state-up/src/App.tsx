import { useState } from "react";
import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import { products } from "./data/products";

function App() {
  const [cartCount, setCartCount] = useState(0);

  function handleAddToCart() {
    setCartCount(cartCount + 1);
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header cartCount={cartCount} />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="mb-6 text-2xl font-bold text-slate-900">
          Onze producten
        </h1>
        <ProductGrid products={products} onAddToCart={handleAddToCart} />
      </main>
    </div>
  );
}

export default App;
