import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import type { Product } from "./types/product";

const mouse: Product = {
  id: 1,
  name: "Gaming Mouse",
  category: "Muizen",
  priceInCents: 4999,
  image: "/images/gaming-mouse.svg",
  stock: 12,
};

const keyboard: Product = {
  id: 2,
  name: "Mechanical Keyboard",
  category: "Toetsenborden",
  priceInCents: 8999,
  image: "/images/mechanical-keyboard.svg",
  stock: 5,
};

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="mb-6 text-2xl font-bold text-slate-900">
          Onze producten
        </h1>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ProductCard product={mouse} />
          <ProductCard product={keyboard} />
        </div>
      </main>
    </div>
  );
}

export default App;
