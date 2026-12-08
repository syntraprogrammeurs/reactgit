import { createContext } from "react";

export type FavoritesContextValue = {
  favoriteIds: number[];
  isFavorite: (productId: number) => boolean;
  toggleFavorite: (productId: number) => void;
};

export const FavoritesContext = createContext<FavoritesContextValue | null>(
  null,
);
