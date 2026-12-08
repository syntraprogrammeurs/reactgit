// De gebruiker zoals de API hem teruggeeft: zonder wachtwoord.
export type AuthUser = {
  id: number;
  email: string;
  fullName: string;
  role: string;
};

// De inhoud van het token.
export type JwtPayload = {
  sub: number;
  email: string;
  role: string;
};

export type AuthResponse = {
  accessToken: string;
  user: AuthUser;
};
