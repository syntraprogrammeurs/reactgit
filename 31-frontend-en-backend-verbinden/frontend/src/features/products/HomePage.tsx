import { useState } from "react";
import ErrorState from "../../shared/ErrorState";
import LoadingState from "../../shared/LoadingState";
import { useApiData } from "../../shared/useApiData";
import ProductFilters from "./ProductFilters";
import ProductGrid from "./ProductGrid";
import {
  defaultFilterValues,
  filterProducts,
  getCategories,
} from "./filterProducts";
import type { ProductFilterValues } from "./filterProducts";
import { fetchProducts } from "./productsApi";

function HomePage() {
  const productsState = useApiData("products", fetchProducts);
  const [filters, setFilters] =
    useState<ProductFilterValues>(defaultFilterValues);

  if (productsState.status === "loading") {
    return <LoadingState label="Producten laden..." />;
  }

  if (productsState.status === "error") {
    return (
      <ErrorState
        message={productsState.message}
        onRetry={productsState.reload}
      />
    );
  }

  const products = productsState.data;
  const categories = getCategories(products);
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
