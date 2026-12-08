import { Link } from "react-router";
import { useCart } from "../cart/useCart";
import type { Product } from "./types";
import { formatPrice } from "../../shared/formatPrice";
import FavoriteButton from "../favorites/FavoriteButton";
import StockBadge from "./StockBadge";

type ProductCardProps = {
  product: Product;
};

function ProductCard({ product }: ProductCardProps) {
  const cart = useCart();

  const isSoldOut = product.stock === 0;

  function handleAddToCart() {
    cart.addToCart(product);
  }

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <Link to={`/producten/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          className={
            isSoldOut
              ? "aspect-[4/3] w-full bg-slate-100 object-cover opacity-40"
              : "aspect-[4/3] w-full bg-slate-100 object-cover"
          }
        />
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          {product.category}
        </p>
        <h2 className="text-lg font-semibold text-slate-900">
          <Link to={`/producten/${product.id}`} className="hover:underline">
            {product.name}
          </Link>
        </h2>
        <StockBadge stock={product.stock} />
        <FavoriteButton productId={product.id} productName={product.name} />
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
      </div>
    </article>
  );
}

export default ProductCard;
