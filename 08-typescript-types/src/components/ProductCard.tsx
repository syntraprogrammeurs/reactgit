import type { Product } from "../types/product";
import { formatPrice } from "../utils/formatPrice";

type ProductCardProps = {
  product: Product;
};

function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <img
        src={product.image}
        alt={product.name}
        className="aspect-[4/3] w-full bg-slate-100 object-cover"
      />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h2 className="text-lg font-semibold text-slate-900">{product.name}</h2>
        <p className="text-xl font-bold text-indigo-600">
          {formatPrice(product.priceInCents)}
        </p>
      </div>
    </article>
  );
}

export default ProductCard;
