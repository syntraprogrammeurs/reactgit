import { apiRequest } from "../../shared/api/apiClient";
import type { Product } from "./types";

export function fetchProducts(): Promise<Product[]> {
  return apiRequest<Product[]>("/products");
}

export function fetchProduct(id: number): Promise<Product> {
  return apiRequest<Product>(`/products/${id}`);
}
