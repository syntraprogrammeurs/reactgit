import Cart from "./components/Cart";
import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import { products } from "./data/products";

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto grid max-w-6xl gap-8 px-4 py-8 lg:grid-cols-[1fr_320px]">
        <section>
          <h1 className="mb-6 text-2xl font-bold text-slate-900">
            Onze producten
          </h1>
          <ProductGrid products={products} />
        </section>
        <Cart />
      </main>
    </div>
  );
}

export default App;
