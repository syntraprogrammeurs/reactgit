import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { renderWithProviders } from "../../test/renderWithProviders";
import { API_URL, server } from "../../test/server";
import LoginPage from "./LoginPage";

async function fillAndSubmit() {
  const user = userEvent.setup();

  await user.type(screen.getByLabelText("E-mailadres"), "emma@voorbeeld.be");
  await user.type(screen.getByLabelText("Wachtwoord"), "Emma1234!");
  await user.click(screen.getByRole("button", { name: "Aanmelden" }));
}

describe("LoginPage", () => {
  it("toont de foutmelding van de API bij een fout wachtwoord", async () => {
    renderWithProviders(<LoginPage />, "/aanmelden");

    await fillAndSubmit();

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "E-mailadres of wachtwoord is onjuist.",
    );
    expect(localStorage.getItem("techstore-token")).toBeNull();
  });

  it("bewaart het token na een geslaagde aanmelding", async () => {
    server.use(
      http.post(`${API_URL}/auth/login`, () =>
        HttpResponse.json({
          accessToken: "test-token",
          user: {
            id: 2,
            email: "emma@voorbeeld.be",
            fullName: "Emma Peeters",
            role: "customer",
          },
        }),
      ),
    );

    renderWithProviders(<LoginPage />, "/aanmelden");

    await fillAndSubmit();

    await expect
      .poll(() => localStorage.getItem("techstore-token"))
      .toBe("test-token");
  });
});
