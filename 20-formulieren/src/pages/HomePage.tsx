import ProductGrid from "../components/ProductGrid";
import { products } from "../data/products";

function HomePage() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Onze producten</h1>
      <ProductGrid products={products} />
    </>
  );
}

export default HomePage;
