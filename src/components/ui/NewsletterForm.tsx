"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";

export function NewsletterForm({ list = "general", tone = "light", cta = "Send me stories" }: { list?: "general" | "kids" | "grownups"; tone?: "light" | "dark"; cta?: string }) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    try {
      const res = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, name, list }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setState("done");
      setMsg(data.message);
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  const dark = tone === "dark";
  return (
    <AnimatePresence mode="wait">
      {state === "done" ? (
        <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className={`flex items-center gap-3 rounded-3xl p-4 ${dark ? "bg-paper/10 text-paper" : "bg-white text-ink"}`}>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-teal text-white"><Check className="h-5 w-5" /></span>
          <p className="font-semibold">{msg}</p>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={submit} className="space-y-2.5" exit={{ opacity: 0, y: -10 }}>
          <div className="grid gap-2.5 sm:grid-cols-[0.8fr_1.2fr]">
            <label className="sr-only" htmlFor={`nl-name-${list}`}>First name</label>
            <input id={`nl-name-${list}`} value={name} onChange={(e) => setName(e.target.value)} placeholder="First name" autoComplete="given-name"
              className={`h-14 rounded-full px-5 outline-none ring-2 transition focus:ring-teal ${dark ? "bg-paper/10 text-paper ring-paper/20 placeholder:text-paper/50" : "bg-white text-ink ring-ink/10 placeholder:text-ink/40"}`} />
            <label className="sr-only" htmlFor={`nl-email-${list}`}>Email</label>
            <input id={`nl-email-${list}`} type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" autoComplete="email"
              className={`h-14 rounded-full px-5 outline-none ring-2 transition focus:ring-teal ${dark ? "bg-paper/10 text-paper ring-paper/20 placeholder:text-paper/50" : "bg-white text-ink ring-ink/10 placeholder:text-ink/40"}`} />
          </div>
          <button disabled={state === "loading"} className="btn btn-sun w-full disabled:opacity-70">
            {state === "loading" ? <LoaderCircle className="h-5 w-5 animate-spin" /> : <>{cta}<ArrowRight className="h-4 w-4" /></>}
          </button>
          {state === "error" && <p className="text-sm font-semibold text-sun-deep">{msg}</p>}
          <p className={`text-xs ${dark ? "text-paper/60" : "text-ink-soft"}`}>No spam, ever. Unsubscribe whenever you like.</p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
