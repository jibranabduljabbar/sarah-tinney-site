"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X, Truck, Download } from "lucide-react";
import { useEffect } from "react";
import { useCart } from "@/lib/cart";
import { formatMoney } from "@/lib/money";
import { ProductArt } from "@/components/shop/ProductArt";

export function CartDrawer() {
  const { open, setOpen, totals, currency, setQty, remove, lastAdded } = useCart();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[80] bg-ink/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            className="fixed inset-y-0 right-0 z-[90] flex w-full max-w-md flex-col bg-paper shadow-2xl sm:inset-y-3 sm:right-3 sm:rounded-[2rem]"
            initial={{ x: "105%" }}
            animate={{ x: 0 }}
            exit={{ x: "105%" }}
            transition={{ type: "spring", stiffness: 260, damping: 32 }}
            role="dialog"
            aria-modal="true"
            aria-label="Your cart"
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
              <h2 className="text-3xl">Your bag</h2>
              <button onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full bg-white ring-1 ring-ink/10 transition hover:rotate-90" aria-label="Close cart">
                <X className="h-5 w-5" />
              </button>
            </div>

            {totals.items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <motion.div initial={{ rotate: -10, scale: 0.8 }} animate={{ rotate: 0, scale: 1 }} className="grid h-24 w-24 place-items-center rounded-full bg-sky">
                  <ShoppingBag className="h-10 w-10 text-teal-ink" />
                </motion.div>
                <p className="font-display text-2xl">Your bag is quiet. Too quiet.</p>
                <p className="text-ink-soft">Jack would not stand for it. Pick a book and make some noise.</p>
                <Link href="/shop" onClick={() => setOpen(false)} className="btn btn-primary mt-2">Browse the shop</Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 space-y-3 overflow-y-auto px-4 py-4 sm:px-6">
                  <AnimatePresence initial={false}>
                    {totals.items.map(({ product, qty, unit }) => (
                      <motion.li
                        key={product.id}
                        layout
                        initial={{ opacity: 0, y: 20, backgroundColor: product.id === lastAdded ? "#ffe9a8" : "#ffffff" }}
                        animate={{ opacity: 1, y: 0, backgroundColor: "#ffffff" }}
                        exit={{ opacity: 0, x: 60 }}
                        transition={{ duration: 0.5 }}
                        className="flex gap-4 rounded-2xl p-3 ring-1 ring-ink/5"
                      >
                        <ProductArt product={product} sizes="96px" className="h-24 w-24 shrink-0 rounded-xl" />
                        <div className="flex min-w-0 flex-1 flex-col">
                          <Link href={`/shop/${product.slug}`} onClick={() => setOpen(false)} className="font-semibold leading-snug hover:text-teal-deep">{product.title}</Link>
                          <span className="mt-0.5 flex items-center gap-1.5 text-sm text-ink-soft">
                            {product.digital ? <Download className="h-3.5 w-3.5" /> : <Truck className="h-3.5 w-3.5" />}
                            {product.format}
                          </span>
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center rounded-full bg-paper ring-1 ring-ink/10">
                              <button onClick={() => setQty(product.id, qty - 1)} className="grid h-8 w-8 place-items-center" aria-label="One less"><Minus className="h-3.5 w-3.5" /></button>
                              <span className="w-6 text-center text-sm font-bold tabular-nums">{qty}</span>
                              <button onClick={() => setQty(product.id, qty + 1)} className="grid h-8 w-8 place-items-center" aria-label="One more"><Plus className="h-3.5 w-3.5" /></button>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold tabular-nums">{formatMoney(unit * qty, currency)}</span>
                              <button onClick={() => remove(product.id)} className="grid h-8 w-8 place-items-center rounded-full text-ink/50 hover:bg-blush hover:text-ink" aria-label={`Remove ${product.title}`}>
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
                <div className="space-y-2 border-t border-ink/10 px-6 py-5">
                  <div className="flex justify-between text-ink-soft"><span>Subtotal</span><span className="tabular-nums">{formatMoney(totals.subtotal, currency)}</span></div>
                  <div className="flex justify-between text-ink-soft">
                    <span>Shipping {totals.needsShipping ? "(within Australia)" : ""}</span>
                    <span className="tabular-nums">{totals.needsShipping ? formatMoney(totals.shipping, currency) : "Free, it's a download"}</span>
                  </div>
                  <div className="flex justify-between pt-1 text-lg font-extrabold"><span>Total</span><span className="tabular-nums">{formatMoney(totals.total, currency)}</span></div>
                  <Link href="/checkout" onClick={() => setOpen(false)} className="btn btn-sun mt-3 w-full">Checkout</Link>
                  <p className="pt-1 text-center text-xs text-ink-soft">Pay by card with Stripe or with PayPal</p>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
