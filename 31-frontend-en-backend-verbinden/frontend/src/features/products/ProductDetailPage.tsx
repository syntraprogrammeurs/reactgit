import { Link, useParams } from "react-router";
import StockBadge from "./StockBadge";
import { useCart } from "../cart/useCart";
import ErrorState from "../../shared/ErrorState";
import LoadingState from "../../shared/LoadingState";
import { useApiData } from "../../shared/useApiData";
import { fetchProduct } from "./productsApi";
import { formatPrice } from "../../shared/formatPrice";

function ProductDetailPage() {
  const { productId } = useParams();
  const cart = useCart();

  const id = Number(productId);
  const productState = useApiData(`product-${id}`, () => fetchProduct(id));

  if (productState.status === "loading") {
    return <LoadingState label="Product laden..." />;
  }

  if (productState.status === "error") {
    return (
      <div className="py-8">
        <ErrorState
          message={productState.message}
          onRetry={productState.reload}
        />
        <Link
          to="/"
          className="mt-4 inline-block text-sm font-medium text-indigo-600 hover:underline"
        >
          Terug naar de producten
        </Link>
      </div>
    );
  }

  const product = productState.data;
  const isSoldOut = product.stock === 0;

  return (
    <div>
      <Link
        to="/"
        className="text-sm font-medium text-indigo-600 hover:underline"
      >
        Terug naar de producten
      </Link>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <img
          src={product.image}
          alt={product.name}
          className="aspect-[4/3] w-full rounded-2xl bg-slate-100 object-cover"
        />
        <div className="flex flex-col gap-3">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            {product.category}
          </p>
          <h1 className="text-3xl font-bold text-slate-900">{product.name}</h1>
          <StockBadge stock={product.stock} />
          <p className="text-3xl font-bold text-indigo-600">
            {formatPrice(product.priceInCents)}
          </p>
          <button
            type="button"
            onClick={() => cart.addToCart(product)}
            disabled={isSoldOut}
            className="mt-4 w-fit rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            In winkelwagen
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;
