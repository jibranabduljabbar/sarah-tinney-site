import { cartSchema } from "@/lib/validate";
import { priceCart } from "@/lib/pricing";
import { stripe } from "@/lib/stripe";
import { siteUrl } from "@/lib/site-url";

export async function POST(req: Request) {
  const parsed = cartSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Your bag looks empty" }, { status: 400 });
  const { currency, lines } = parsed.data;
  const cart = priceCart(lines, currency);
  if (cart.items.length === 0) return Response.json({ error: "Your bag looks empty" }, { status: 400 });

  const client = stripe();
  const base = siteUrl(req);
  if (!client) {
    // Demo mode: no keys yet, so walk through to the thank you page.
    return Response.json({ url: "/checkout/success?demo=stripe" });
  }

  const session = await client.checkout.sessions.create({
    mode: "payment",
    currency: currency.toLowerCase(),
    line_items: cart.items.map(({ product, qty, unit }) => ({
      quantity: qty,
      price_data: {
        currency: currency.toLowerCase(),
        unit_amount: unit,
        product_data: {
          name: `${product.title} (${product.format})`,
          images: product.image ? [`${base}${product.image}`] : undefined,
          metadata: { product_id: String(product.id) },
        },
      },
    })),
    ...(cart.needsShipping
      ? {
          shipping_address_collection: { allowed_countries: ["AU"] },
          shipping_options: [
            { shipping_rate_data: { display_name: "Australia Post", type: "fixed_amount", fixed_amount: { amount: cart.shipping, currency: currency.toLowerCase() } } },
          ],
        }
      : {}),
    metadata: { cart: JSON.stringify(cart.items.map((i) => [i.product.id, i.qty])) },
    success_url: `${base}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${base}/checkout?cancelled=1`,
  });
  return Response.json({ url: session.url });
}
