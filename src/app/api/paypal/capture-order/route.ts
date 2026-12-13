import { z } from "zod";
import { paypal, paypalConfigured } from "@/lib/paypal";
import { saveOrder } from "@/lib/supabase";
import { getProductById } from "@/data/products";

type Capture = {
  id: string;
  status: string;
  payer?: { email_address?: string; name?: { given_name?: string; surname?: string } };
  purchase_units?: {
    custom_id?: string;
    shipping?: unknown;
    payments?: { captures?: { amount: { currency_code: string; value: string }; custom_id?: string }[] };
  }[];
};

export async function POST(req: Request) {
  const parsed = z.object({ orderId: z.string().min(5).max(64) }).safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Missing order" }, { status: 400 });
  if (!paypalConfigured()) return Response.json({ error: "PayPal is not set up yet" }, { status: 501 });

  const cap = await paypal<Capture>(`/v2/checkout/orders/${encodeURIComponent(parsed.data.orderId)}/capture`);
  const unit = cap.purchase_units?.[0];
  const c = unit?.payments?.captures?.[0];
  const cur = c?.amount.currency_code ?? "AUD";
  const pairs: [number, number][] = (() => { try { return JSON.parse(c?.custom_id ?? unit?.custom_id ?? "[]"); } catch { return []; } })();
  const items = pairs.map(([id, qty]) => {
    const p = getProductById(id);
    return { id, qty, title: p?.title ?? String(id), format: p?.format ?? "", unit_cents: p ? (cur === "AUD" ? p.aud : p.usd) : 0 };
  });
  const total = Math.round(Number(c?.amount.value ?? 0) * 100);
  const subtotal = items.reduce((s, i) => s + i.unit_cents * i.qty, 0);
  await saveOrder({
    provider: "paypal",
    provider_ref: cap.id,
    email: cap.payer?.email_address ?? null,
    name: [cap.payer?.name?.given_name, cap.payer?.name?.surname].filter(Boolean).join(" ") || null,
    currency: cur,
    subtotal_cents: subtotal,
    shipping_cents: Math.max(0, total - subtotal),
    total_cents: total,
    items,
    shipping_address: unit?.shipping ?? null,
    status: cap.status,
  });
  return Response.json({ status: cap.status, id: cap.id });
}
