import { useState } from "react";
import ProductFilters from "../components/ProductFilters";
import ProductGrid from "../components/ProductGrid";
import { products } from "../data/products";
import {
  defaultFilterValues,
  filterProducts,
  getCategories,
} from "../utils/filterProducts";
import type { ProductFilterValues } from "../utils/filterProducts";

const categories = getCategories(products);

function HomePage() {
  const [filters, setFilters] =
    useState<ProductFilterValues>(defaultFilterValues);

  const visibleProducts = filterProducts(products, filters);

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Onze producten</h1>
      <ProductFilters
        values={filters}
        categories={categories}
        onChange={setFilters}
        onReset={() => setFilters(defaultFilterValues)}
      />

      {visibleProducts.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">
          Geen producten gevonden. Pas je zoekterm of filters aan.
        </p>
      ) : (
        <>
          <p className="mb-4 text-sm text-slate-600">
            {visibleProducts.length} van {products.length} producten
          </p>
          <ProductGrid products={visibleProducts} />
        </>
      )}
    </>
  );
}

export default HomePage;
