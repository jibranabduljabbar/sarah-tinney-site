export type Currency = "AUD" | "USD";

export function formatMoney(cents: number, currency: Currency) {
  const value = cents / 100;
  const formatted = new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
  }).format(value);
  return currency === "USD" ? `US${formatted}` : formatted;
}

export function priceOf(p: { aud: number; usd: number }, currency: Currency) {
  return currency === "AUD" ? p.aud : p.usd;
}

export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${d} ${months[m - 1]} ${y}`;
}
