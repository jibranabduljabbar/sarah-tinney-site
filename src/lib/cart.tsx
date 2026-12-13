"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Currency } from "./money";
import { priceCart, type CartLine } from "./pricing";

type CartState = {
  lines: CartLine[];
  currency: Currency;
  open: boolean;
  ready: boolean;
  count: number;
  totals: ReturnType<typeof priceCart>;
  add: (id: number, qty?: number) => void;
  setQty: (id: number, qty: number) => void;
  remove: (id: number) => void;
  clear: () => void;
  setCurrency: (c: Currency) => void;
  setOpen: (o: boolean) => void;
  lastAdded: number | null;
};

const CartContext = createContext<CartState | null>(null);
const KEY = "st-cart-v1";

function read(): { lines: CartLine[]; currency: Currency } {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const v = JSON.parse(raw);
      return { lines: Array.isArray(v.lines) ? v.lines : [], currency: v.currency === "USD" ? "USD" : "AUD" };
    }
  } catch {}
  return { lines: [], currency: "AUD" };
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [currency, setCurrencyState] = useState<Currency>("AUD");
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [lastAdded, setLastAdded] = useState<number | null>(null);

  useEffect(() => {
    const v = read();
    // Restore the saved cart once the browser is available.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLines(v.lines);
    setCurrencyState(v.currency);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify({ lines, currency }));
    } catch {}
  }, [lines, currency, ready]);

  const add = useCallback((id: number, qty = 1) => {
    setLines((prev) => {
      const found = prev.find((l) => l.id === id);
      if (found) return prev.map((l) => (l.id === id ? { ...l, qty: Math.min(20, l.qty + qty) } : l));
      return [...prev, { id, qty }];
    });
    setLastAdded(id);
    setOpen(true);
  }, []);
  const setQty = useCallback((id: number, qty: number) => {
    setLines((prev) => (qty <= 0 ? prev.filter((l) => l.id !== id) : prev.map((l) => (l.id === id ? { ...l, qty: Math.min(20, qty) } : l))));
  }, []);
  const remove = useCallback((id: number) => setLines((prev) => prev.filter((l) => l.id !== id)), []);
  const clear = useCallback(() => setLines([]), []);
  const setCurrency = useCallback((c: Currency) => setCurrencyState(c), []);

  const value = useMemo<CartState>(() => {
    const totals = priceCart(lines, currency);
    return {
      lines, currency, open, ready, totals, lastAdded,
      count: lines.reduce((s, l) => s + l.qty, 0),
      add, setQty, remove, clear, setCurrency, setOpen,
    };
  }, [lines, currency, open, ready, lastAdded, add, setQty, remove, clear, setCurrency]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
