import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { renderWithProviders } from "../../test/renderWithProviders";
import { API_URL, server } from "../../test/server";
import HomePage from "./HomePage";

describe("HomePage", () => {
  it("toont eerst een laadmelding en daarna de producten uit de API", async () => {
    renderWithProviders(<HomePage />);

    expect(screen.getByText("Producten laden...")).toBeInTheDocument();
    expect(await screen.findByText("Gaming Mouse")).toBeInTheDocument();
    expect(screen.getByText("6 van 6 producten")).toBeInTheDocument();
  });

  it("filtert de producten wanneer de gebruiker een zoekterm typt", async () => {
    const user = userEvent.setup();
    renderWithProviders(<HomePage />);
    await screen.findByText("Gaming Mouse");

    await user.type(screen.getByLabelText("Zoeken"), "laptop");

    expect(screen.getByText("1 van 6 producten")).toBeInTheDocument();
    expect(screen.queryByText("Gaming Mouse")).not.toBeInTheDocument();
  });

  it("toont een foutmelding wanneer de API een fout geeft", async () => {
    server.use(
      http.get(`${API_URL}/products`, () =>
        HttpResponse.json(
          { message: "Interne fout", statusCode: 500 },
          { status: 500 },
        ),
      ),
    );

    renderWithProviders(<HomePage />);

    expect(await screen.findByRole("alert")).toHaveTextContent("Interne fout");
    expect(
      screen.getByRole("button", { name: "Opnieuw proberen" }),
    ).toBeInTheDocument();
  });

  it("toont een lege toestand wanneer er geen producten zijn", async () => {
    server.use(
      http.get(`${API_URL}/products`, () => HttpResponse.json([])),
    );

    renderWithProviders(<HomePage />);

    expect(
      await screen.findByText(/Geen producten gevonden/),
    ).toBeInTheDocument();
  });
});
