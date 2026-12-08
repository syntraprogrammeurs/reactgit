import { useState } from "react";
import type { Product } from "../types/product";
import { formatPrice } from "../utils/formatPrice";
import StockBadge from "./StockBadge";

type ProductCardProps = {
  product: Product;
};

function ProductCard({ product }: ProductCardProps) {
  const [count, setCount] = useState(0);
  const isSoldOut = product.stock === 0;

  function handleAddToCart() {
    setCount(count + 1);
  }

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <img
        src={product.image}
        alt={product.name}
        className={
          isSoldOut
            ? "aspect-[4/3] w-full bg-slate-100 object-cover opacity-40"
            : "aspect-[4/3] w-full bg-slate-100 object-cover"
        }
      />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          {product.category}
        </p>
        <h2 className="text-lg font-semibold text-slate-900">{product.name}</h2>
        <StockBadge stock={product.stock} />
        <p className="text-xl font-bold text-indigo-600">
          {formatPrice(product.priceInCents)}
        </p>
        {isSoldOut && (
          <p className="text-sm text-slate-500">
            Binnenkort opnieuw verkrijgbaar.
          </p>
        )}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isSoldOut}
          className="mt-auto rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          In winkelwagen
        </button>
        {count > 0 && (
          <p className="text-center text-sm text-slate-600">
            {count} keer toegevoegd
          </p>
        )}
      </div>
    </article>
  );
}

export default ProductCard;
