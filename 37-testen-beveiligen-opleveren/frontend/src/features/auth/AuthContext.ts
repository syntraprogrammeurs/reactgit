import { createContext } from "react";
import type { LoginInput, RegisterInput } from "./authApi";
import type { AuthUser } from "./types";

export type AuthContextValue = {
  user: AuthUser | null;
  isLoading: boolean;
  login: (input: LoginInput) => Promise<void>;
  register: (input: RegisterInput) => Promise<void>;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);
