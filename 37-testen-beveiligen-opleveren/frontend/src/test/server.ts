import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";
import { products } from "./fixtures";

export const API_URL = "http://localhost:3000";

// De antwoorden die de nagemaakte API standaard geeft.
export const handlers = [
  http.get(`${API_URL}/products`, () => HttpResponse.json(products)),

  http.post(`${API_URL}/auth/login`, () =>
    HttpResponse.json(
      {
        message: "E-mailadres of wachtwoord is onjuist.",
        error: "Unauthorized",
        statusCode: 401,
      },
      { status: 401 },
    ),
  ),
];

export const server = setupServer(...handlers);
