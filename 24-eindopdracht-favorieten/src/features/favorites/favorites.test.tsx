import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import FavoriteButton from "./FavoriteButton";
import FavoritesProvider from "./FavoritesProvider";

describe("FavoriteButton", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("maakt van een product een favoriet en terug", async () => {
    const user = userEvent.setup();

    render(
      <FavoritesProvider>
        <FavoriteButton productId={1} productName="Gaming Mouse" />
      </FavoritesProvider>,
    );

    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-pressed", "false");

    await user.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(localStorage.getItem("techstore-favorites")).toBe("[1]");

    await user.click(button);
    expect(button).toHaveAttribute("aria-pressed", "false");
  });
});
