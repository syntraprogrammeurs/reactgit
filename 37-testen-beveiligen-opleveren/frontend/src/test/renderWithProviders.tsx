import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router";
import AuthProvider from "../features/auth/AuthProvider";
import CartProvider from "../features/cart/CartProvider";
import NotificationProvider from "../shared/notifications/NotificationProvider";

// Tekent een component met dezelfde providers als de echte applicatie.
// Elke test krijgt een eigen, lege cache en probeert mislukte requests niet opnieuw.
export function renderWithProviders(ui: ReactNode, route = "/") {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[route]}>
        <NotificationProvider>
          <AuthProvider>
            <CartProvider>{ui}</CartProvider>
          </AuthProvider>
        </NotificationProvider>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}
