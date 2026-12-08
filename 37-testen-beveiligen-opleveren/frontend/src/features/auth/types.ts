export type AuthUser = {
  id: number;
  email: string;
  fullName: string;
  role: string;
};

export type AuthResponse = {
  accessToken: string;
  user: AuthUser;
};
