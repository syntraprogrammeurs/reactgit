import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createOrder, fetchMyOrders } from "./ordersApi";
import type { OrderInput } from "./types";

export function useMyOrders() {
  return useQuery({
    queryKey: ["orders", "mine"],
    queryFn: fetchMyOrders,
  });
}

export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: OrderInput) => createOrder(input),
    onSuccess: () => {
      // De voorraad is gedaald en er is een bestelling bij.
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
}
