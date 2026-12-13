"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, ShoppingBag, X, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { SocialRow } from "@/components/ui/Social";
import { useCart } from "@/lib/cart";
import { site } from "@/data/site";
import { nav } from "@/data/nav";


export function Header() {
  const pathname = usePathname();
  const { count, setOpen, currency, setCurrency } = useCart();
  const [menu, setMenu] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 420 && y > prev && !menu);
  });

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
  }, [menu]);

  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-120%" : "0%" }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="sticky top-0 z-50 px-3 pt-3 sm:px-5"
      >
        <div
          className={`mx-auto flex max-w-[1320px] items-center justify-between gap-3 rounded-full py-2 pl-5 pr-2 transition-all duration-500 ${
            scrolled ? "bg-white/85 shadow-[0_18px_40px_-24px_rgba(23,35,59,.45)] ring-1 ring-ink/5 backdrop-blur-xl" : "bg-transparent"
          }`}
        >
          <Logo />
          <nav className="hidden lg:block" aria-label="Main" onMouseLeave={() => setHover(null)}>
            <ul className="flex items-center gap-1">
              {nav.map((n) => (
                <li key={n.href} className="relative">
                  <Link
                    href={n.href}
                    onMouseEnter={() => setHover(n.href)}
                    className={`relative z-10 block rounded-full px-4 py-2 text-[0.95rem] font-semibold transition-colors ${active(n.href) ? "text-teal-ink" : "text-ink/80 hover:text-ink"}`}
                  >
                    {n.label}
                  </Link>
                  {(hover ?? (nav.find((x) => active(x.href))?.href || null)) === n.href && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-sky"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-1.5">
            <div className="hidden items-center rounded-full bg-paper-2 p-1 text-xs font-bold sm:flex" role="group" aria-label="Currency">
              {(["AUD", "USD"] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setCurrency(c)}
                  aria-pressed={currency === c}
                  className={`relative rounded-full px-2.5 py-1.5 transition-colors ${currency === c ? "text-paper" : "text-ink/60 hover:text-ink"}`}
                >
                  {currency === c && <motion.span layoutId="cur-pill" className="absolute inset-0 rounded-full bg-ink" />}
                  <span className="relative">{c}</span>
                </button>
              ))}
            </div>
            <button
              onClick={() => setOpen(true)}
              className="relative grid h-12 w-12 place-items-center rounded-full bg-ink text-paper transition hover:rotate-[-8deg] hover:scale-105"
              aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
            >
              <ShoppingBag className="h-5 w-5" />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0, rotate: -40 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 18 }}
                    className="absolute -right-1 -top-1 grid h-6 min-w-6 place-items-center rounded-full bg-sun px-1 text-xs font-extrabold text-ink ring-2 ring-paper"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <button
              onClick={() => setMenu(true)}
              className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink ring-1 ring-ink/10 lg:hidden"
              aria-label="Open menu"
              aria-expanded={menu}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menu && (
          <motion.div
            className="fixed inset-0 z-[70] overflow-y-auto bg-teal-ink text-paper lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex items-center justify-between px-6 pt-5">
              <Logo tone="light" />
              <button onClick={() => setMenu(false)} className="grid h-12 w-12 place-items-center rounded-full bg-paper text-ink" aria-label="Close menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            <ul className="mt-8 px-6">
              {[{ href: "/", label: "Home" }, ...nav].map((n, i) => (
                <motion.li
                  key={n.href}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.05, ease: [0.22, 1, 0.36, 1], duration: 0.6 }}
                  className="border-b border-paper/15"
                >
                  <Link
                    href={n.href}
                    onClick={() => setMenu(false)}
                    className="flex items-center justify-between py-3.5 font-display text-[2.2rem] leading-none sm:text-5xl"
                  >
                    {n.label}
                    <ArrowUpRight className={`h-7 w-7 ${active(n.href) ? "text-sun" : "text-paper/40"}`} />
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 px-6 pb-10">
              <div className="flex items-center rounded-full bg-paper/10 p-1 text-sm font-bold">
                {(["AUD", "USD"] as const).map((c) => (
                  <button key={c} onClick={() => setCurrency(c)} aria-pressed={currency === c} className={`rounded-full px-4 py-2 ${currency === c ? "bg-paper text-ink" : "text-paper/70"}`}>
                    {c}
                  </button>
                ))}
              </div>
              <SocialRow item="bg-paper/10 text-paper hover:bg-sun hover:text-ink" />
              <a href={`mailto:${site.email}`} className="w-full text-paper/80 underline underline-offset-4">{site.email}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
