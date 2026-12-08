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
        <div className="max-w-xs">
          <ProductCard />
        </div>
      </main>
    </div>
  );
}

export default App;
