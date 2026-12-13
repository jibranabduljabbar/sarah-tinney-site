"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { PostSummary } from "@/lib/post-utils";
import { PostCard } from "./PostCard";

const filters = ["All", "Fiction", "Behind the Stories", "News", "Notes"] as const;

export function JournalGrid({ posts }: { posts: PostSummary[] }) {
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const [count, setCount] = useState(9);
  const list = useMemo(() => posts.filter((p) => f === "All" || p.kind === f), [posts, f]);
  return (
    <>
      <div className="-mx-2 overflow-x-auto px-2 pb-2 [scrollbar-width:none]">
        <div className="flex w-max gap-2 rounded-full bg-white p-1.5 ring-1 ring-ink/5">
          {filters.map((x) => (
            <button key={x} onClick={() => { setF(x); setCount(9); }} aria-pressed={f === x} className={`relative rounded-full px-4 py-2.5 text-sm font-bold ${f === x ? "text-paper" : "text-ink/70 hover:text-ink"}`}>
              {f === x && <motion.span layoutId="jr-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <span className="relative">{x}</span>
            </button>
          ))}
        </div>
      </div>
      <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.slice(0, count).map((p) => (
            <motion.div key={p.slug} layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.4 }}>
              <PostCard post={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {count < list.length && (
        <div className="mt-12 text-center">
          <button onClick={() => setCount((c) => c + 9)} className="btn btn-ghost">Show more</button>
        </div>
      )}
    </>
  );
}
