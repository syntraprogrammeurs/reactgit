import { useContext } from "react";
import { FavoritesContext } from "./FavoritesContext";
import type { FavoritesContextValue } from "./FavoritesContext";

export function useFavorites(): FavoritesContextValue {
  const favorites = useContext(FavoritesContext);

  if (favorites === null) {
    throw new Error(
      "useFavorites moet binnen een FavoritesProvider gebruikt worden.",
    );
  }

  return favorites;
}
