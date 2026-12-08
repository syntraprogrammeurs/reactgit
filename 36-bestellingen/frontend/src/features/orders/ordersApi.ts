import { apiRequest } from "../../shared/api/apiClient";
import type { Order, OrderInput } from "./types";

export function createOrder(input: OrderInput): Promise<Order> {
  return apiRequest<Order>("/orders", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function fetchMyOrders(): Promise<Order[]> {
  return apiRequest<Order[]>("/orders/mine");
}
