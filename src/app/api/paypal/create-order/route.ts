import { cartSchema } from "@/lib/validate";
import { priceCart } from "@/lib/pricing";
import { paypal, paypalConfigured, money } from "@/lib/paypal";

export async function POST(req: Request) {
  const parsed = cartSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Your bag looks empty" }, { status: 400 });
  if (!paypalConfigured()) return Response.json({ error: "PayPal is not set up yet" }, { status: 501 });
  const { currency, lines } = parsed.data;
  const cart = priceCart(lines, currency);

  const order = await paypal<{ id: string }>("/v2/checkout/orders", {
    intent: "CAPTURE",
    purchase_units: [
      {
        description: "Sarah Tinney books",
        custom_id: JSON.stringify(cart.items.map((i) => [i.product.id, i.qty])).slice(0, 127),
        amount: {
          currency_code: currency,
          value: money(cart.total),
          breakdown: { item_total: { currency_code: currency, value: money(cart.subtotal) }, shipping: { currency_code: currency, value: money(cart.shipping) } },
        },
        items: cart.items.map(({ product, qty, unit }) => ({
          name: `${product.title} (${product.format})`.slice(0, 127),
          quantity: String(qty),
          unit_amount: { currency_code: currency, value: money(unit) },
          category: product.digital ? "DIGITAL_GOODS" : "PHYSICAL_GOODS",
        })),
      },
    ],
    application_context: { shipping_preference: cart.needsShipping ? "GET_FROM_FILE" : "NO_SHIPPING", brand_name: "Sarah Tinney" },
  });
  return Response.json({ id: order.id });
}
