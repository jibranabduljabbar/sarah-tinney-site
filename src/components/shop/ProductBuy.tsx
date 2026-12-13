"use client";

import Link from "next/link";
import { useState } from "react";
import { Minus, Plus, ShoppingBag, Download, Truck } from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "@/lib/cart";
import { formatMoney, priceOf } from "@/lib/money";

export function ProductBuy({ product, siblings }: { product: Product; siblings: Product[] }) {
  const { add, currency } = useCart();
  const [qty, setQty] = useState(1);
  return (
    <div>
      <p className="font-display text-4xl font-semibold tabular-nums">{formatMoney(priceOf(product, currency), currency)}</p>
      {siblings.length > 1 && (
        <div className="mt-6">
          <p className="text-sm font-bold text-ink-soft">Format</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {siblings.map((s) => (
              <Link key={s.id} href={`/shop/${s.slug}`} scroll={false} aria-current={s.id === product.id ? "page" : undefined}
                className={`rounded-full px-4 py-2.5 text-sm font-bold ring-2 transition ${s.id === product.id ? "bg-ink text-paper ring-ink" : "bg-white ring-ink/10 hover:ring-ink/40"}`}>
                {s.format}
              </Link>
            ))}
          </div>
        </div>
      )}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="flex h-14 items-center rounded-full bg-white ring-2 ring-ink/10">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-14 w-12 place-items-center" aria-label="One less"><Minus className="h-4 w-4" /></button>
          <span className="w-8 text-center text-lg font-bold tabular-nums" aria-live="polite">{qty}</span>
          <button onClick={() => setQty((q) => Math.min(20, q + 1))} className="grid h-14 w-12 place-items-center" aria-label="One more"><Plus className="h-4 w-4" /></button>
        </div>
        <button onClick={() => add(product.id, qty)} className="btn btn-sun h-14 flex-1 sm:flex-none sm:px-10">
          <ShoppingBag className="h-5 w-5" /> Add to bag
        </button>
      </div>
      <p className="mt-4 flex items-center gap-2 text-sm text-ink-soft">
        {product.digital ? <><Download className="h-4 w-4" /> Instant download, sent to your email after payment.</> : <><Truck className="h-4 w-4" /> Posted from Far North Queensland. Ships within Australia.</>}
      </p>
    </div>
  );
}
