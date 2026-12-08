import { useContext } from "react";
import { AuthContext } from "./AuthContext";
import type { AuthContextValue } from "./AuthContext";

export function useAuth(): AuthContextValue {
  const auth = useContext(AuthContext);

  if (auth === null) {
    throw new Error("useAuth moet binnen een AuthProvider gebruikt worden.");
  }

  return auth;
}
