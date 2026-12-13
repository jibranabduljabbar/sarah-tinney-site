"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useTransform, type PanInfo } from "framer-motion";
import { Hand } from "lucide-react";

type Card = { src: string; alt: string };

/** A stack of story spreads you can flick through, like turning cards on the table. */
export function ClueCards({ cards, accent = "#5f7114" }: { cards: Card[]; accent?: string }) {
  const [order, setOrder] = useState(cards.map((_, i) => i));
  const next = () => setOrder((o) => [...o.slice(1), o[0]]);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[30rem] select-none">
      {order
        .slice(0, 4)
        .reverse()
        .map((idx, posFromBack, arr) => {
          const depth = arr.length - 1 - posFromBack;
          return <CardItem key={idx} card={cards[idx]} depth={depth} onThrow={next} accent={accent} />;
        })}
      <p className="absolute -bottom-12 left-0 right-0 flex items-center justify-center gap-2 font-hand text-2xl text-ink/80">
        <Hand className="h-5 w-5" /> Flick a page to see the next one
      </p>
    </div>
  );
}

function CardItem({ card, depth, onThrow, accent }: { card: Card; depth: number; onThrow: () => void; accent: string }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 220], [-18, 18]);
  const top = depth === 0;
  const tilt = [0, -5, 4, -3][depth] ?? 0;

  function end(_: unknown, info: PanInfo) {
    if (Math.abs(info.offset.x) > 90 || Math.abs(info.velocity.x) > 500) onThrow();
  }

  return (
    <AnimatePresence>
      <motion.button
        type="button"
        aria-label={top ? `${card.alt}. Show the next page` : undefined}
        tabIndex={top ? 0 : -1}
        onClick={top ? onThrow : undefined}
        drag={top ? "x" : false}
        dragSnapToOrigin
        onDragEnd={end}
        style={{ x: top ? x : 0, rotate: top ? rotate : tilt, zIndex: 10 - depth }}
        initial={{ scale: 0.9, y: 30, opacity: 0 }}
        animate={{ scale: 1 - depth * 0.05, y: depth * 16, opacity: 1, rotate: top ? 0 : tilt }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        whileTap={top ? { cursor: "grabbing", scale: 1.02 } : undefined}
        className={`absolute inset-0 overflow-hidden rounded-[2rem] bg-white p-2.5 shadow-[0_30px_60px_-30px_rgba(23,35,59,.55)] ${top ? "cursor-grab" : ""}`}
      >
        <div className="relative h-full w-full overflow-hidden rounded-[1.5rem]">
          <Image src={card.src} alt={card.alt} fill sizes="(min-width:1024px) 480px, 90vw" className="pointer-events-none object-cover" draggable={false} />
        </div>
        {top && <span className="absolute bottom-5 left-5 rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: accent }}>Inside the book</span>}
      </motion.button>
    </AnimatePresence>
  );
}
