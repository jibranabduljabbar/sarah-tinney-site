"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { categories, products, type Category } from "@/data/products";
import { books } from "@/data/books";
import { ProductCard } from "./ProductCard";

export function ShopGrid() {
  const params = useSearchParams();
  const bookParam = params.get("book");
  const [cat, setCat] = useState<Category | "all">("all");
  const [book, setBook] = useState<string | null>(books.some((b) => b.slug === bookParam) ? bookParam : null);

  const list = useMemo(
    () => products.filter((p) => (cat === "all" || p.category.includes(cat)) && (!book || p.book === book)),
    [cat, book],
  );

  return (
    <>
      <div className="sticky top-[5.5rem] z-30 -mx-2 overflow-x-auto px-2 py-3 [scrollbar-width:none]">
        <div className="flex w-max gap-2 rounded-full bg-white/80 p-1.5 shadow-[0_10px_30px_-20px_rgba(23,35,59,.5)] ring-1 ring-ink/5 backdrop-blur-xl">
          {categories.map((c) => (
            <button key={c.id} onClick={() => setCat(c.id)} aria-pressed={cat === c.id} className={`relative rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${cat === c.id ? "text-paper" : "text-ink/70 hover:text-ink"}`}>
              {cat === c.id && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <span className="relative">{c.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button onClick={() => setBook(null)} aria-pressed={!book} className={`rounded-full px-3.5 py-1.5 text-sm font-semibold ring-1 transition ${!book ? "bg-teal text-white ring-teal" : "bg-white ring-ink/10 hover:ring-ink/30"}`}>All books</button>
        {books.map((b) => (
          <button key={b.slug} onClick={() => setBook(b.slug)} aria-pressed={book === b.slug} className={`rounded-full px-3.5 py-1.5 text-sm font-semibold ring-1 transition ${book === b.slug ? "text-white" : "bg-white ring-ink/10 hover:ring-ink/30"}`} style={book === b.slug ? { background: b.accent, boxShadow: "none" } : undefined}>
            {b.title}
          </button>
        ))}
      </div>
      <motion.div layout className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {list.map((p, k) => (
            <motion.div key={p.id} className="h-full" layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.35 }}>
              <ProductCard product={p} index={k} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {list.length === 0 && <p className="mt-10 text-center text-lg text-ink-soft">Nothing here yet. Try another shelf.</p>}
    </>
  );
}
