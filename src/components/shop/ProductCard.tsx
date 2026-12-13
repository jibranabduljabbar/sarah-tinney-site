"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Plus, Download, Check } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/data/products";
import { useCart } from "@/lib/cart";
import { formatMoney, priceOf } from "@/lib/money";
import { ProductArt } from "./ProductArt";

export function Price({ product, className = "" }: { product: Product; className?: string }) {
  const { currency } = useCart();
  return <span className={`tabular-nums ${className}`}>{formatMoney(priceOf(product, currency), currency)}</span>;
}

export function AddButton({ product, className = "", label = "Add to bag" }: { product: Product; className?: string; label?: string }) {
  const { add } = useCart();
  const [done, setDone] = useState(false);
  return (
    <button
      onClick={() => {
        add(product.id);
        setDone(true);
        setTimeout(() => setDone(false), 1400);
      }}
      className={className}
      aria-label={`${label}: ${product.title}, ${product.format}`}
    >
      {done ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
      <span>{done ? "Added" : label}</span>
    </button>
  );
}

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group card-lift flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-ink/5"
    >
      <Link href={`/shop/${product.slug}`} className="relative block aspect-square overflow-hidden" aria-label={`${product.title}, ${product.format}`}>
        <ProductArt product={product} className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
        {product.digital && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-ink backdrop-blur">
            <Download className="h-3 w-3" /> Instant download
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-3.5 sm:p-5">
        <Link href={`/shop/${product.slug}`} className="font-display text-[1.05rem] leading-tight transition-colors hover:text-teal-deep sm:text-xl">{product.title}</Link>
        <div className="mt-auto flex items-center justify-between gap-2">
          <Price product={product} className="text-base font-extrabold sm:text-lg" />
          <AddButton product={product} label="Add" className="inline-flex items-center gap-1 rounded-full bg-ink px-3 py-2 text-sm font-bold text-paper transition hover:-rotate-2 hover:bg-teal-deep sm:gap-1.5 sm:px-4 sm:py-2.5" />
        </div>
      </div>
    </motion.article>
  );
}
