import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import StockBadge from "./StockBadge";

describe("StockBadge", () => {
  it("toont Uitverkocht wanneer de voorraad 0 is", () => {
    render(<StockBadge stock={0} />);

    expect(screen.getByText("Uitverkocht")).toBeInTheDocument();
  });

  it("waarschuwt wanneer de voorraad bijna op is", () => {
    render(<StockBadge stock={2} />);

    expect(screen.getByText("Nog maar 2 op voorraad")).toBeInTheDocument();
  });

  it("toont Op voorraad bij voldoende voorraad", () => {
    render(<StockBadge stock={10} />);

    expect(screen.getByText("Op voorraad")).toBeInTheDocument();
  });
});
