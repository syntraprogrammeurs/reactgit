import { describe, expect, it } from "vitest";
import { centsToInput, parsePrice } from "./parsePrice";

describe("parsePrice", () => {
  it("aanvaardt een komma en een punt", () => {
    expect(parsePrice("19,99")).toBe(1999);
    expect(parsePrice("19.99")).toBe(1999);
  });

  it("aanvaardt een bedrag zonder decimalen", () => {
    expect(parsePrice("20")).toBe(2000);
  });

  it("rondt correct af naar hele centen", () => {
    expect(parsePrice("0,29")).toBe(29);
    expect(parsePrice("1299,99")).toBe(129999);
  });

  it("weigert tekst, negatieve bedragen en drie decimalen", () => {
    expect(parsePrice("gratis")).toBeNull();
    expect(parsePrice("-5")).toBeNull();
    expect(parsePrice("1,999")).toBeNull();
    expect(parsePrice("")).toBeNull();
  });

  it("zet centen terug om naar invoertekst", () => {
    expect(centsToInput(1999)).toBe("19,99");
    expect(centsToInput(2000)).toBe("20,00");
  });
});
