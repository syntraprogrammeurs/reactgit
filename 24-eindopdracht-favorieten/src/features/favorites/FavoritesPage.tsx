import { Link } from "react-router";
import ProductGrid from "../products/ProductGrid";
import { products } from "../products/products";
import { useFavorites } from "./useFavorites";

function FavoritesPage() {
  const favorites = useFavorites();

  const favoriteProducts = products.filter((product) =>
    favorites.isFavorite(product.id),
  );

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">
        Jouw favorieten
      </h1>

      {favoriteProducts.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">
          Je hebt nog geen favorieten.{" "}
          <Link to="/" className="font-medium text-indigo-600 hover:underline">
            Bekijk de producten
          </Link>
        </p>
      ) : (
        <ProductGrid products={favoriteProducts} />
      )}
    </>
  );
}

export default FavoritesPage;
