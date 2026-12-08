import type { Product } from "../types/product";
import ProductCard from "./ProductCard";

type ProductGridProps = {
  products: Product[];
  onAddToCart: (product: Product) => void;
};

function ProductGrid({ products, onAddToCart }: ProductGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

export default ProductGrid;
