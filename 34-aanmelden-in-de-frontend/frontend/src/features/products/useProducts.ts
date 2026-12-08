import { useQuery } from "@tanstack/react-query";
import { fetchProduct, fetchProducts } from "./productsApi";

export function useProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });
}

export function useProduct(id: number) {
  return useQuery({
    queryKey: ["products", id],
    queryFn: () => fetchProduct(id),
  });
}
