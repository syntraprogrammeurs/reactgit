import { describe, expect, it } from "vitest";
import { formatPrice } from "./formatPrice";

describe("formatPrice", () => {
  it("zet centen om naar euro met een komma", () => {
    expect(formatPrice(4999)).toContain("49,99");
  });

  it("toont het euroteken", () => {
    expect(formatPrice(100)).toContain("€");
  });
});
