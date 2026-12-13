"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useCart } from "@/lib/cart";

const confetti = Array.from({ length: 28 }, (_, i) => ({ x: (i * 47) % 100, d: (i % 7) * 0.12, c: ["#2fc7c2", "#f2994a", "#ffe9a8", "#9db23a", "#f6dfe8"][i % 5], r: (i * 61) % 360 }));

export function SuccessView() {
  const params = useSearchParams();
  const { clear } = useCart();
  const demo = params.get("demo");
  useEffect(() => { if (params.get("session_id") || params.get("paypal") || params.get("demo")) clear(); }, [params, clear]);

  return (
    <div className="relative mx-auto max-w-2xl py-16 text-center">
      <div className="pointer-events-none absolute inset-x-0 -top-10 h-80 overflow-hidden" aria-hidden>
        {confetti.map((c, k) => (
          <motion.span key={k} className="absolute top-0 h-3 w-2 rounded-sm" style={{ left: `${c.x}%`, background: c.c }} initial={{ y: -40, rotate: c.r, opacity: 1 }} animate={{ y: 320, rotate: c.r + 540, opacity: 0 }} transition={{ duration: 2.4, delay: c.d, ease: "easeIn" }} />
        ))}
      </div>
      <motion.div initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 260, damping: 14 }} className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-teal text-white">
        <Check className="h-12 w-12" strokeWidth={3} />
      </motion.div>
      <h1 className="mt-8 text-[clamp(2.6rem,6vw,4.4rem)] font-semibold">Thank you!</h1>
      <p className="mt-4 text-lg text-ink-soft">Your order is in. A receipt is on its way to your inbox, downloads are sent straight away, and signed books get posted as soon as Sarah&apos;s pen is out.</p>
      {demo && <p className="mx-auto mt-6 max-w-md rounded-2xl bg-butter/70 p-4 text-sm">This is a preview of the checkout. Connect Stripe and PayPal keys to take real payments.</p>}
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link href="/" className="btn btn-primary">Back home</Link>
        <Link href="/freebies" className="btn btn-ghost">Grab a freebie</Link>
      </div>
    </div>
  );
}
