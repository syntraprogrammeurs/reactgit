import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createProduct,
  deleteProduct,
  updateProduct,
} from "../products/productsApi";
import type { Product, ProductInput } from "../products/types";

const PRODUCTS_KEY = ["products"];

export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: ProductInput) => createProduct(input),
    // De lijst in de cache klopt niet meer: laat ze opnieuw ophalen.
    onSuccess: () => queryClient.invalidateQueries({ queryKey: PRODUCTS_KEY }),
  });
}

export function useUpdateProduct(id: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: ProductInput) => updateProduct(id, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: PRODUCTS_KEY }),
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteProduct(id),

    // Optimistic update: haal het product al uit de lijst voor de server antwoordt.
    onMutate: async (id: number) => {
      await queryClient.cancelQueries({ queryKey: PRODUCTS_KEY });

      const previousProducts =
        queryClient.getQueryData<Product[]>(PRODUCTS_KEY);

      queryClient.setQueryData<Product[]>(PRODUCTS_KEY, (current) =>
        current?.filter((product) => product.id !== id),
      );

      return { previousProducts };
    },

    // Mislukt het verwijderen, dan zetten we de oude lijst terug.
    onError: (_error, _id, context) => {
      queryClient.setQueryData(PRODUCTS_KEY, context?.previousProducts);
    },

    // In beide gevallen halen we daarna de echte toestand op.
    onSettled: () => queryClient.invalidateQueries({ queryKey: PRODUCTS_KEY }),
  });
}
