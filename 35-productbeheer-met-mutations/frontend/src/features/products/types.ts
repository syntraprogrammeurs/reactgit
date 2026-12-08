export type Product = {
  id: number;
  name: string;
  category: string;
  categoryId: number;
  priceInCents: number;
  image: string;
  stock: number;
};

export type Category = {
  id: number;
  name: string;
};

// Wat we naar de API sturen om een product aan te maken of te wijzigen.
export type ProductInput = {
  name: string;
  priceInCents: number;
  image: string;
  stock: number;
  categoryId: number;
};
