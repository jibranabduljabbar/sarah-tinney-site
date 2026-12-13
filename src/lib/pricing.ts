import { getProductById } from "@/data/products";
import type { Currency } from "./money";
import { priceOf } from "./money";

export type CartLine = { id: number; qty: number };

/** Flat shipping for physical items inside Australia, set in env so Sarah can change it. */
export function shippingCents(currency: Currency) {
  const aud = Number(process.env.NEXT_PUBLIC_SHIPPING_AUD_CENTS ?? 1000);
  const usd = Number(process.env.NEXT_PUBLIC_SHIPPING_USD_CENTS ?? 700);
  return currency === "AUD" ? aud : usd;
}

/** Always recompute totals from the catalogue. Never trust prices sent by a browser. */
export function priceCart(lines: CartLine[], currency: Currency) {
  const items = lines
    .map((l) => {
      const p = getProductById(Number(l.id));
      const qty = Math.max(1, Math.min(20, Math.floor(Number(l.qty) || 1)));
      return p ? { product: p, qty, unit: priceOf(p, currency) } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);
  const subtotal = items.reduce((s, i) => s + i.unit * i.qty, 0);
  const needsShipping = items.some((i) => !i.product.digital);
  const shipping = needsShipping ? shippingCents(currency) : 0;
  return { items, subtotal, shipping, total: subtotal + shipping, needsShipping };
}
