"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Volume2, VolumeX, Quote } from "lucide-react";
import { noisyReviews, awards } from "@/data/site";
import { Reveal, WordsUp } from "@/components/ui/Reveal";

const letters = [
  { l: "A", word: "Ahem!", img: "/images/cover-noisy-day.webp", alt: "Jack's Noisy Day cover", color: "#2fc7c2", f: 330 },
  { l: "B", word: "Bang!", img: "/images/noisy-bang.webp", alt: "Bang! Jack builds a house", color: "#f2994a", f: 392 },
  { l: "C", word: "Clap clap!", img: "/images/noisy-clap.webp", alt: "Clap clap! Jack watches a great show", color: "#e7b923", f: 440 },
  { l: "F", word: "Fart!", img: "/images/noisy-fart.webp", alt: "Fart! Jack releases a bit of wind", color: "#9db23a", f: 196 },
  { l: "J", word: "Jingle!", img: "/images/noisy-jingle.webp", alt: "Jingle! Jack rings the doorbell", color: "#d9692a", f: 660 },
  { l: "N", word: "Neigh!", img: "/images/noisy-neigh.webp", alt: "Neigh! Jack practises his showjumping", color: "#b0527a", f: 523 },
  { l: "Z", word: "Zap!", img: "/images/cover-noisy-day.webp", alt: "Jack's Noisy Day cover", color: "#5a46b8", f: 784 },
];

/** A tiny synth so each letter makes its own little noise. Quiet by default, only plays after a tap. */
function useBlip() {
  const ctx = useRef<AudioContext | null>(null);
  return (freq: number) => {
    try {
      ctx.current ??= new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const c = ctx.current;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(freq, c.currentTime);
      o.frequency.exponentialRampToValueAtTime(freq * 1.6, c.currentTime + 0.12);
      g.gain.setValueAtTime(0.0001, c.currentTime);
      g.gain.exponentialRampToValueAtTime(0.12, c.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.35);
      o.connect(g).connect(c.destination);
      o.start();
      o.stop(c.currentTime + 0.4);
    } catch {}
  };
}

export function NoisyDay() {
  const [active, setActive] = useState(1);
  const [sound, setSound] = useState(false);
  const [burst, setBurst] = useState(0);
  const blip = useBlip();
  const cur = letters[active];

  const press = (k: number) => {
    setActive(k);
    setBurst((b) => b + 1);
    if (sound) blip(letters[k].f);
  };

  return (
    <section className="relative overflow-hidden bg-sky py-24 sm:py-32">
      <div className="paper-grain pointer-events-none absolute inset-0 opacity-40" aria-hidden />
      <div className="container-x relative">
        <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Reveal><p className="eyebrow text-teal-ink">Home of Jack&apos;s Noisy Day</p></Reveal>
            <WordsUp text="A to Z, at full volume." className="mt-4 text-[clamp(2.6rem,6vw,5rem)] font-semibold" />
          </div>
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-ink-soft">
              A raucous romp through the alphabet, with a noise for every letter from Ahem! to Zap. It began as a first birthday present for Jack, dreamed up on a walk with him in his pram. Tap a letter and see.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
          <Reveal className="order-2 lg:order-1">
            <div className="flex flex-wrap justify-center gap-3 lg:justify-start" role="tablist" aria-label="Letters from the book">
              {letters.map((x, k) => (
                <motion.button
                  key={x.l}
                  role="tab"
                  aria-selected={k === active}
                  aria-label={`${x.l} is for ${x.word}`}
                  onClick={() => press(k)}
                  whileHover={{ y: -6, rotate: k % 2 ? 6 : -6 }}
                  whileTap={{ scale: 0.88 }}
                  className="relative grid h-[4.4rem] w-[4.4rem] place-items-center rounded-[1.4rem] font-display text-4xl font-bold sm:h-20 sm:w-20 sm:text-5xl"
                  style={{
                    background: k === active ? x.color : "white",
                    color: k === active ? "white" : "#17233b",
                    boxShadow: `0 7px 0 0 ${k === active ? "rgba(23,35,59,.35)" : "rgba(23,35,59,.12)"}`,
                  }}
                >
                  {x.l}
                </motion.button>
              ))}
              <button
                onClick={() => setSound((s) => !s)}
                className="grid h-[4.4rem] w-[4.4rem] place-items-center rounded-[1.4rem] bg-ink text-paper sm:h-20 sm:w-20"
                aria-pressed={sound}
                aria-label={sound ? "Turn sound off" : "Turn sound on"}
              >
                {sound ? <Volume2 className="h-7 w-7" /> : <VolumeX className="h-7 w-7" />}
              </button>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {awards.slice(0, 4).map((a) => (
                <div key={a.name} className="flex items-center gap-3 rounded-2xl bg-white/70 p-3">
                  <Image src={a.image} alt="" width={52} height={52} className="h-12 w-12 object-contain" />
                  <div className="text-sm leading-snug">
                    <p className="font-bold">{a.name}</p>
                    <p className="text-ink-soft">{a.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap justify-center gap-4 lg:justify-start">
              <Link href="/books/jacks-noisy-day" className="btn btn-primary">All about the book <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/shop/jacks-noisy-day-hardcover" className="btn btn-sun">Order a signed copy</Link>
            </div>
          </Reveal>

          <div className="relative order-1 mx-auto w-full max-w-[34rem] lg:order-2">
            <div className="relative aspect-[1971/2000] rotate-2 overflow-hidden rounded-[2.2rem] bg-white p-3 shadow-[0_40px_80px_-40px_rgba(23,35,59,.6)]">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={cur.img + active}
                  initial={{ opacity: 0, scale: 1.08, rotate: -3 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full overflow-hidden rounded-[1.6rem]"
                >
                  <Image src={cur.img} alt={cur.alt} fill sizes="(min-width:1024px) 520px, 90vw" className="object-cover" />
                </motion.div>
              </AnimatePresence>
            </div>
            <AnimatePresence>
              <motion.div
                key={burst}
                initial={{ scale: 0, rotate: -30, opacity: 0 }}
                animate={{ scale: 1, rotate: -8, opacity: 1 }}
                transition={{ type: "spring", stiffness: 420, damping: 14 }}
                className="absolute -bottom-10 -left-4 z-10 sm:-bottom-12 sm:-left-12"
                aria-hidden
              >
                <svg viewBox="0 0 200 140" className="h-28 w-40 drop-shadow-lg sm:h-36 sm:w-52">
                  <path d="M100 5l14 30 34-20-8 34 40 2-30 24 30 26-40 2 6 34-32-18-14 32-14-32-34 18 8-34-40-4 30-24-28-26 38-2-6-34 32 20z" fill={cur.color} stroke="#17233b" strokeWidth="4" strokeLinejoin="round" />
                  <text x="100" y="82" textAnchor="middle" fontFamily="Fraunces Variable, serif" fontWeight="800" fontSize={cur.word.length > 7 ? 24 : 32} fill="white" stroke="#17233b" strokeWidth="1.5">{cur.word}</text>
                </svg>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-24 grid gap-5 md:grid-cols-3">
          {noisyReviews.map((r, k) => (
            <Reveal key={r.source} delay={k * 0.1}>
              <figure className="card-lift relative h-full rounded-[1.75rem] bg-white p-7">
                <Quote className="h-8 w-8 text-teal" />
                <blockquote className="mt-3 text-[1.02rem] leading-relaxed text-ink">{r.text}</blockquote>
                <figcaption className="mt-5 font-bold text-teal-ink">Review on {r.source}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
