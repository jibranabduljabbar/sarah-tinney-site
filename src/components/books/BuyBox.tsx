"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, Truck } from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "@/lib/cart";
import { formatMoney, priceOf } from "@/lib/money";
import { AddButton } from "@/components/shop/ProductCard";

export function BuyBox({ options, amazon, accent }: { options: Product[]; amazon?: string; accent: string }) {
  const { currency } = useCart();
  const [sel, setSel] = useState(options[0]?.id);
  const cur = options.find((o) => o.id === sel) ?? options[0];
  if (!cur) return null;
  return (
    <div className="rounded-[1.75rem] bg-white p-5 shadow-[0_24px_50px_-35px_rgba(23,35,59,.5)] ring-1 ring-ink/5 sm:p-6">
      <p className="text-sm font-bold text-ink-soft">Choose your copy</p>
      <div className="mt-3 grid gap-2" role="radiogroup" aria-label="Format">
        {options.map((o) => (
          <button
            key={o.id}
            role="radio"
            aria-checked={o.id === sel}
            onClick={() => setSel(o.id)}
            className={`relative flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left transition ${o.id === sel ? "text-ink" : "bg-paper text-ink/80 hover:bg-paper-2"}`}
          >
            {o.id === sel && <motion.span layoutId="fmt" className="absolute inset-0 rounded-2xl ring-2" style={{ background: `${accent}14`, ["--tw-ring-color" as string]: accent }} transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
            <span className="relative flex items-center gap-2 font-semibold">
              {o.digital ? <Download className="h-4 w-4" /> : <Truck className="h-4 w-4" />}
              {o.title.includes("Colouring") ? `Colouring book, ${o.format}` : o.format}
            </span>
            <span className="relative font-extrabold tabular-nums">{formatMoney(priceOf(o, currency), currency)}</span>
          </button>
        ))}
      </div>
      {cur.note && <p className="mt-3 rounded-xl bg-butter/60 px-3 py-2 text-sm">{cur.note}</p>}
      <div className="mt-4 flex flex-wrap gap-3">
        <AddButton product={cur} className="btn btn-sun flex-1" />
        <Link href={`/shop/${cur.slug}`} className="btn btn-ghost">Details</Link>
      </div>
      {amazon && (
        <a href={amazon} target="_blank" rel="noopener" className="mt-4 flex items-center justify-center gap-1.5 text-sm font-semibold text-teal-deep underline-offset-4 hover:underline">
          Outside Australia? Find it on Amazon <ArrowUpRight className="h-4 w-4" />
        </a>
      )}
    </div>
  );
}
