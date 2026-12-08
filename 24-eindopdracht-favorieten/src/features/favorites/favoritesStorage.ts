const STORAGE_KEY = "techstore-favorites";

export function loadFavorites(): number[] {
  try {
    const savedText = localStorage.getItem(STORAGE_KEY);

    if (savedText === null) {
      return [];
    }

    const savedIds: unknown = JSON.parse(savedText);
    return Array.isArray(savedIds) ? (savedIds as number[]) : [];
  } catch {
    return [];
  }
}

export function saveFavorites(productIds: number[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(productIds));
  } catch {
    // Opslaan lukt niet. De favorieten blijven wel werken tot de pagina sluit.
  }
}
