// Zet tekst zoals "19,99" of "19.99" om naar centen. Geeft null bij ongeldige invoer.
export function parsePrice(text: string): number | null {
  const normalized = text.trim().replace(",", ".");

  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) {
    return null;
  }

  return Math.round(Number(normalized) * 100);
}

// Zet centen om naar tekst voor een invoerveld: 1999 wordt "19,99".
export function centsToInput(priceInCents: number): string {
  return (priceInCents / 100).toFixed(2).replace(".", ",");
}
