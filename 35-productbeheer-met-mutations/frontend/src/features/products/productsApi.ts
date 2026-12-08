import { apiRequest } from "../../shared/api/apiClient";
import type { Category, Product, ProductInput } from "./types";

export function fetchProducts(): Promise<Product[]> {
  return apiRequest<Product[]>("/products");
}

export function fetchProduct(id: number): Promise<Product> {
  return apiRequest<Product>(`/products/${id}`);
}

export function fetchCategories(): Promise<Category[]> {
  return apiRequest<Category[]>("/categories");
}

export function createProduct(input: ProductInput): Promise<Product> {
  return apiRequest<Product>("/products", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function updateProduct(
  id: number,
  input: ProductInput,
): Promise<Product> {
  return apiRequest<Product>(`/products/${id}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}

export function deleteProduct(id: number): Promise<void> {
  return apiRequest<void>(`/products/${id}`, { method: "DELETE" });
}
