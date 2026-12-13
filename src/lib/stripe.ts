import "server-only";
import Stripe from "stripe";

let s: Stripe | null | undefined;
export function stripe(): Stripe | null {
  if (s !== undefined) return s;
  s = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;
  return s;
}
