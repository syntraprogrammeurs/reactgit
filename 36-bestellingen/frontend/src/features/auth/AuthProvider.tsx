import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import type { ReactNode } from "react";
import {
  clearToken,
  getToken,
  saveToken,
} from "../../shared/api/tokenStorage";
import { AuthContext } from "./AuthContext";
import type { AuthContextValue } from "./AuthContext";
import * as authApi from "./authApi";
import type { LoginInput, RegisterInput } from "./authApi";
import type { AuthResponse } from "./types";

const ME_KEY = ["auth", "me"];

type AuthProviderProps = {
  children: ReactNode;
};

function AuthProvider({ children }: AuthProviderProps) {
  const queryClient = useQueryClient();
  const [hasToken, setHasToken] = useState(() => getToken() !== null);

  // Is er een bewaard token, dan vragen we de server wie erbij hoort.
  const meQuery = useQuery({
    queryKey: ME_KEY,
    queryFn: async () => {
      try {
        return await authApi.fetchMe();
      } catch (error) {
        // Het token is ongeldig of verlopen: weg ermee.
        clearToken();
        throw error;
      }
    },
    enabled: hasToken,
    staleTime: Infinity,
    retry: false,
  });

  function startSession(response: AuthResponse) {
    saveToken(response.accessToken);
    queryClient.setQueryData(ME_KEY, response.user);
    setHasToken(true);
  }

  const value: AuthContextValue = {
    user: hasToken && meQuery.isSuccess ? meQuery.data : null,
    isLoading: hasToken && meQuery.isPending,
    login: async (input: LoginInput) => {
      startSession(await authApi.login(input));
    },
    register: async (input: RegisterInput) => {
      startSession(await authApi.register(input));
    },
    logout: () => {
      clearToken();
      setHasToken(false);
      queryClient.removeQueries({ queryKey: ME_KEY });
    },
  };

  return <AuthContext value={value}>{children}</AuthContext>;
}

export default AuthProvider;
