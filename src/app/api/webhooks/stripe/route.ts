import type Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { saveOrder } from "@/lib/supabase";
import { getProductById } from "@/data/products";

export async function POST(req: Request) {
  const client = stripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!client || !secret) return new Response("Stripe is not configured", { status: 501 });

  const sig = req.headers.get("stripe-signature");
  const raw = await req.text();
  let event: Stripe.Event;
  try {
    event = client.webhooks.constructEvent(raw, sig ?? "", secret);
  } catch (err) {
    return new Response(`Webhook error: ${(err as Error).message}`, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const s = event.data.object as Stripe.Checkout.Session;
    const pairs: [number, number][] = JSON.parse(s.metadata?.cart ?? "[]");
    const cur = (s.currency ?? "aud").toUpperCase();
    const items = pairs.map(([id, qty]) => {
      const p = getProductById(id);
      return { id, qty, title: p?.title ?? String(id), format: p?.format ?? "", unit_cents: p ? (cur === "AUD" ? p.aud : p.usd) : 0 };
    });
    await saveOrder({
      provider: "stripe",
      provider_ref: s.id,
      email: s.customer_details?.email ?? null,
      name: s.customer_details?.name ?? null,
      currency: cur,
      subtotal_cents: s.amount_subtotal ?? 0,
      shipping_cents: s.total_details?.amount_shipping ?? 0,
      total_cents: s.amount_total ?? 0,
      items,
      shipping_address: s.collected_information?.shipping_details ?? null,
      status: s.payment_status,
    });
  }
  return Response.json({ received: true });
}
