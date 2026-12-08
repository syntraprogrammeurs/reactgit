import Header from "./components/Header";
import ProductCard from "./components/ProductCard";

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="mb-6 text-2xl font-bold text-slate-900">
          Onze producten
        </h1>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ProductCard
            name="Gaming Mouse"
            price="€ 49,99"
            image="/images/gaming-mouse.svg"
          />
          <ProductCard
            name="Mechanical Keyboard"
            price="€ 89,99"
            image="/images/mechanical-keyboard.svg"
          />
          <ProductCard
            name="Wireless Headset"
            price="€ 79,99"
            image="/images/wireless-headset.svg"
          />
        </div>
      </main>
    </div>
  );
}

export default App;
