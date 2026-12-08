const euroFormatter = new Intl.NumberFormat("nl-BE", {
  style: "currency",
  currency: "EUR",
});

export function formatPrice(priceInCents: number): string {
  return euroFormatter.format(priceInCents / 100);
}
