import { useFavorites } from "./useFavorites";

type FavoriteButtonProps = {
  productId: number;
  productName: string;
};

function FavoriteButton({ productId, productName }: FavoriteButtonProps) {
  const favorites = useFavorites();
  const isFavorite = favorites.isFavorite(productId);

  return (
    <button
      type="button"
      onClick={() => favorites.toggleFavorite(productId)}
      aria-pressed={isFavorite}
      aria-label={
        isFavorite
          ? `${productName} verwijderen uit favorieten`
          : `${productName} toevoegen aan favorieten`
      }
      className={
        isFavorite
          ? "w-fit rounded-full border border-rose-300 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700"
          : "w-fit rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100"
      }
    >
      {isFavorite ? "♥ Favoriet" : "♡ Favoriet maken"}
    </button>
  );
}

export default FavoriteButton;
