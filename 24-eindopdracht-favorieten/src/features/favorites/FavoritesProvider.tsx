import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { FavoritesContext } from "./FavoritesContext";
import type { FavoritesContextValue } from "./FavoritesContext";
import { loadFavorites, saveFavorites } from "./favoritesStorage";

type FavoritesProviderProps = {
  children: ReactNode;
};

function FavoritesProvider({ children }: FavoritesProviderProps) {
  const [favoriteIds, setFavoriteIds] = useState<number[]>(loadFavorites);

  useEffect(() => {
    saveFavorites(favoriteIds);
  }, [favoriteIds]);

  function toggleFavorite(productId: number) {
    if (favoriteIds.includes(productId)) {
      setFavoriteIds(favoriteIds.filter((id) => id !== productId));
    } else {
      setFavoriteIds([...favoriteIds, productId]);
    }
  }

  const value: FavoritesContextValue = {
    favoriteIds,
    isFavorite: (productId: number) => favoriteIds.includes(productId),
    toggleFavorite,
  };

  return <FavoritesContext value={value}>{children}</FavoritesContext>;
}

export default FavoritesProvider;
