"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { CreditCard, Lock, LoaderCircle, ArrowLeft, Download, Truck } from "lucide-react";
import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import { useCart } from "@/lib/cart";
import { formatMoney } from "@/lib/money";
import { ProductArt } from "./ProductArt";

const paypalId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;

export function CheckoutView() {
  const { totals, currency, lines, ready, clear, setCurrency } = useCart();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function payWithStripe() {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/checkout/stripe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ currency, lines }) });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error || "Could not start checkout");
      if (String(data.url).includes("demo=")) clear();
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not start checkout");
      setBusy(false);
    }
  }

  if (!ready) return <div className="h-[60vh]" />;

  if (totals.items.length === 0) {
    return (
      <div className="mx-auto max-w-lg py-20 text-center">
        <p className="font-display text-4xl">Your bag is empty</p>
        <p className="mt-3 text-ink-soft">Pop a book or two in and come back.</p>
        <Link href="/shop" className="btn btn-primary mt-8">Go to the shop</Link>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
      <div>
        <Link href="/shop" className="inline-flex items-center gap-2 text-sm font-bold text-ink-soft hover:text-ink"><ArrowLeft className="h-4 w-4" /> Keep shopping</Link>
        <h1 className="mt-4 text-[clamp(2.6rem,6vw,4.6rem)] font-semibold">Checkout</h1>
        <ul className="mt-8 divide-y divide-ink/10 rounded-[1.75rem] bg-white p-2 ring-1 ring-ink/5">
          {totals.items.map(({ product, qty, unit }) => (
            <li key={product.id} className="flex items-center gap-4 p-3">
              <ProductArt product={product} sizes="80px" className="h-20 w-20 shrink-0 rounded-xl" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold leading-snug">{product.title}</p>
                <p className="flex items-center gap-1.5 text-sm text-ink-soft">{product.digital ? <Download className="h-3.5 w-3.5" /> : <Truck className="h-3.5 w-3.5" />}{product.format} · Qty {qty}</p>
              </div>
              <p className="font-bold tabular-nums">{formatMoney(unit * qty, currency)}</p>
            </li>
          ))}
        </ul>
        {totals.needsShipping && (
          <p className="mt-4 rounded-2xl bg-butter/60 p-4 text-sm">
            Physical books are signed and posted from Far North Queensland to addresses in Australia. Readers overseas can find Jack&apos;s books on Amazon, and every PDF works worldwide.
          </p>
        )}
      </div>

      <motion.aside initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="h-max rounded-[2rem] bg-ink p-6 text-paper sm:p-8 lg:sticky lg:top-28">
        <div className="flex items-center justify-between">
          <p className="font-display text-2xl">Order summary</p>
          <div className="flex rounded-full bg-paper/10 p-1 text-xs font-bold">
            {(["AUD", "USD"] as const).map((c) => (
              <button key={c} onClick={() => setCurrency(c)} aria-pressed={currency === c} className={`rounded-full px-3 py-1.5 ${currency === c ? "bg-paper text-ink" : "text-paper/70"}`}>{c}</button>
            ))}
          </div>
        </div>
        <dl className="mt-6 space-y-2.5 text-paper/80">
          <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{formatMoney(totals.subtotal, currency)}</dd></div>
          <div className="flex justify-between"><dt>Shipping</dt><dd className="tabular-nums">{totals.needsShipping ? formatMoney(totals.shipping, currency) : "Free"}</dd></div>
          <div className="flex justify-between border-t border-paper/15 pt-3 text-xl font-extrabold text-paper"><dt>Total</dt><dd className="tabular-nums">{formatMoney(totals.total, currency)}</dd></div>
        </dl>

        <button onClick={payWithStripe} disabled={busy} className="btn btn-sun mt-8 w-full disabled:opacity-70">
          {busy ? <LoaderCircle className="h-5 w-5 animate-spin" /> : <><CreditCard className="h-5 w-5" /> Pay by card</>}
        </button>
        <div className="my-5 flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-paper/50"><span className="h-px flex-1 bg-paper/15" />or<span className="h-px flex-1 bg-paper/15" /></div>

        {paypalId ? (
          <div className="rounded-2xl bg-white p-3">
            <PayPalScriptProvider key={currency} options={{ clientId: paypalId, currency, intent: "capture" }}>
              <PayPalButtons
                style={{ layout: "vertical", shape: "pill", label: "paypal" }}
                createOrder={async () => {
                  const res = await fetch("/api/paypal/create-order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ currency, lines }) });
                  const data = await res.json();
                  if (!res.ok) throw new Error(data.error);
                  return data.id;
                }}
                onApprove={async (data) => {
                  const res = await fetch("/api/paypal/capture-order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ orderId: data.orderID }) });
                  const out = await res.json();
                  if (!res.ok) { setError(out.error || "Payment did not go through"); return; }
                  clear();
                  router.push(`/checkout/success?paypal=${encodeURIComponent(out.id)}`);
                }}
                onError={() => setError("PayPal had a hiccup. Please try again or pay by card.")}
              />
            </PayPalScriptProvider>
          </div>
        ) : (
          <button
            onClick={() => { clear(); router.push("/checkout/success?demo=paypal"); }}
            className="btn w-full bg-[#ffc439] text-[#003087] hover:bg-[#f2b92f]"
            aria-label="Pay with PayPal (demo)"
          >
            Pay with PayPal
          </button>
        )}

        {error && <p className="mt-4 rounded-xl bg-sun/20 p-3 text-sm font-semibold text-butter">{error}</p>}
        <p className="mt-6 flex items-center justify-center gap-2 text-xs text-paper/60"><Lock className="h-3.5 w-3.5" /> Secure payment by Stripe and PayPal. Card details never touch this site.</p>
      </motion.aside>
    </div>
  );
}
