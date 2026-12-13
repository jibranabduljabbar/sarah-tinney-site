"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Send, LoaderCircle, Check } from "lucide-react";

export function ContactForm() {
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setState("loading");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(form)) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setMsg(data.message);
      setState("done");
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Something went wrong");
      setState("error");
    }
  }

  const field = "peer w-full rounded-2xl bg-white px-5 pb-3 pt-7 text-lg outline-none ring-2 ring-ink/10 transition focus:ring-teal";
  const label = "pointer-events-none absolute left-5 top-2.5 text-xs font-bold uppercase tracking-wider text-ink-soft";

  return (
    <AnimatePresence mode="wait">
      {state === "done" ? (
        <motion.div key="ok" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center rounded-[2rem] bg-white p-10 text-center">
          <motion.span initial={{ rotate: -90, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 14 }} className="grid h-20 w-20 place-items-center rounded-full bg-teal text-white"><Check className="h-10 w-10" /></motion.span>
          <p className="mt-6 font-display text-3xl">{msg}</p>
          <p className="mt-2 text-ink-soft">Sarah reads every message and will reply as soon as she can.</p>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={submit} exit={{ opacity: 0, y: -10 }} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative"><input name="name" required autoComplete="name" className={field} id="c-name" /><label htmlFor="c-name" className={label}>Name</label></div>
            <div className="relative"><input name="email" type="email" required autoComplete="email" className={field} id="c-email" /><label htmlFor="c-email" className={label}>Email</label></div>
          </div>
          <div className="relative"><textarea name="message" required rows={6} className={`${field} resize-y`} id="c-msg" /><label htmlFor="c-msg" className={label}>Message</label></div>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <button disabled={state === "loading"} className="btn btn-primary w-full sm:w-auto sm:px-10">
            {state === "loading" ? <LoaderCircle className="h-5 w-5 animate-spin" /> : <>Send message <Send className="h-4 w-4" /></>}
          </button>
          {state === "error" && <p className="font-semibold text-sun-deep">{msg}</p>}
        </motion.form>
      )}
    </AnimatePresence>
  );
}
