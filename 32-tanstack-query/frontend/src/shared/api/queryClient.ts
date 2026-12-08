import { QueryClient } from "@tanstack/react-query";
import { ApiError } from "./apiClient";

// Een fout van de client (statuscode 4xx) opnieuw proberen heeft geen zin:
// een product dat niet bestaat, bestaat een seconde later nog altijd niet.
function shouldRetry(failureCount: number, error: Error): boolean {
  const isClientError =
    error instanceof ApiError && error.status >= 400 && error.status < 500;

  return !isClientError && failureCount < 1;
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Gegevens blijven 30 seconden "vers": in die tijd vraagt de app ze niet opnieuw op.
      staleTime: 30_000,
      retry: shouldRetry,
    },
  },
});
