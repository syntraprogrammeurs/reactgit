import { useRef } from "react";
import type { ProductFilterValues, SortOption } from "../utils/filterProducts";

type ProductFiltersProps = {
  values: ProductFilterValues;
  categories: string[];
  onChange: (values: ProductFilterValues) => void;
  onReset: () => void;
};

const fieldClass =
  "rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200";

function ProductFilters({
  values,
  categories,
  onChange,
  onReset,
}: ProductFiltersProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);

  function handleReset() {
    onReset();
    searchInputRef.current?.focus();
  }

  return (
    <div className="mb-6 grid gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-[1fr_180px_200px_auto] sm:items-end">
      <div className="flex flex-col gap-1">
        <label htmlFor="search" className="text-sm font-medium text-slate-700">
          Zoeken
        </label>
        <input
          id="search"
          ref={searchInputRef}
          type="search"
          placeholder="Bijvoorbeeld: mouse"
          value={values.searchTerm}
          onChange={(event) =>
            onChange({ ...values, searchTerm: event.target.value })
          }
          className={fieldClass}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="category"
          className="text-sm font-medium text-slate-700"
        >
          Categorie
        </label>
        <select
          id="category"
          value={values.category}
          onChange={(event) =>
            onChange({ ...values, category: event.target.value })
          }
          className={fieldClass}
        >
          <option value="">Alle categorieën</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="sortBy" className="text-sm font-medium text-slate-700">
          Sorteren
        </label>
        <select
          id="sortBy"
          value={values.sortBy}
          onChange={(event) =>
            onChange({ ...values, sortBy: event.target.value as SortOption })
          }
          className={fieldClass}
        >
          <option value="name">Naam (A tot Z)</option>
          <option value="priceLow">Prijs (laag naar hoog)</option>
          <option value="priceHigh">Prijs (hoog naar laag)</option>
        </select>
      </div>

      <button
        type="button"
        onClick={handleReset}
        className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
      >
        Filters wissen
      </button>
    </div>
  );
}

export default ProductFilters;
