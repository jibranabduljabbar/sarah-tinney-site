"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion } from "framer-motion";

export function SpreadScroller({ spreads }: { spreads: { src: string; alt: string }[] }) {
  const track = useRef<HTMLDivElement>(null);
  return (
    <div ref={track} className="overflow-hidden">
      <motion.div drag="x" dragConstraints={track} dragElastic={0.08} className="flex w-max cursor-grab gap-5 px-[max(1.1rem,calc((100vw-1280px)/2+2.5rem))] active:cursor-grabbing">
        {spreads.map((s, k) => (
          <motion.figure
            key={s.src}
            initial={{ opacity: 0, y: 40, rotate: k % 2 ? 2 : -2 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: k * 0.08, duration: 0.7 }}
            whileHover={{ rotate: 0, y: -8 }}
            className="w-[78vw] max-w-[26rem] shrink-0 rounded-[1.6rem] bg-white p-2.5 shadow-[0_30px_50px_-35px_rgba(23,35,59,.55)]"
          >
            <div className={`relative overflow-hidden rounded-[1.2rem] ${s.src.includes("train") ? "aspect-[1290/652]" : "aspect-[1971/2000]"}`}>
              <Image src={s.src} alt={s.alt} fill sizes="420px" className="pointer-events-none object-cover" draggable={false} />
            </div>
            <figcaption className="px-2 pb-1 pt-3 text-sm font-semibold text-ink-soft">{s.alt}</figcaption>
          </motion.figure>
        ))}
      </motion.div>
    </div>
  );
}
