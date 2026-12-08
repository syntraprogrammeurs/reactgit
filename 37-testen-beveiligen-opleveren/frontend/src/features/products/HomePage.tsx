import { useState } from "react";
import ErrorState from "../../shared/ErrorState";
import LoadingState from "../../shared/LoadingState";
import ProductFilters from "./ProductFilters";
import ProductGrid from "./ProductGrid";
import {
  defaultFilterValues,
  filterProducts,
  getCategories,
} from "./filterProducts";
import type { ProductFilterValues } from "./filterProducts";
import { useProducts } from "./useProducts";

function HomePage() {
  const productsQuery = useProducts();
  const [filters, setFilters] =
    useState<ProductFilterValues>(defaultFilterValues);

  if (productsQuery.isPending) {
    return <LoadingState label="Producten laden..." />;
  }

  if (productsQuery.isError) {
    return (
      <ErrorState
        message={productsQuery.error.message}
        onRetry={() => productsQuery.refetch()}
      />
    );
  }

  const products = productsQuery.data;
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
