"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Award, Sparkles } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";

const words = ["giggle.", "guess.", "shout.", "wonder."];
const wordColors = ["text-sun-deep", "text-leaf-deep", "text-teal-deep", "text-[#b0527a]"];

const sounds = [
  { t: "Bang!", c: "bg-sun text-ink", pos: "left-[2%] top-[18%]", r: "-8deg", d: 0.2 },
  { t: "Neigh!", c: "bg-leaf text-ink", pos: "right-[4%] top-[8%]", r: "7deg", d: 0.5 },
  { t: "Jingle!", c: "bg-butter text-ink", pos: "left-[6%] bottom-[14%]", r: "5deg", d: 0.8 },
  { t: "Toot toot!", c: "bg-teal text-white", pos: "right-[0%] bottom-[22%]", r: "-6deg", d: 1.1 },
  { t: "Zap!", c: "bg-blush text-ink", pos: "left-[42%] top-[0%]", r: "10deg", d: 1.4 },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "back.out(1.6)" } });
        tl.from(".hero-book", { y: 260, opacity: 0, rotate: (k) => [-30, 20, 34][k], duration: 1.2, stagger: 0.12 }, 0.15)
          .from(".hero-seal", { scale: 0, rotate: -180, duration: 1 }, 0.9)
          .from(".hero-sound", { scale: 0, opacity: 0, duration: 0.7, stagger: 0.09 }, 0.7)
          .from(".hero-note", { opacity: 0, y: 20, duration: 0.6 }, 1.3)
          .from(".hero-arrow path", { strokeDashoffset: 120, duration: 0.9, ease: "power2.out" }, 1.4);

        // books fan out as the page scrolls
        gsap.to(".hero-book-0", { xPercent: -18, rotate: -16, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".hero-book-2", { xPercent: 18, rotate: 18, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".hero-book-1", { yPercent: -10, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });

        // gentle 3D tilt that follows the pointer
        const el = stage.current!;
        const rx = gsap.quickTo(el, "rotationX", { duration: 0.8, ease: "power3" });
        const ry = gsap.quickTo(el, "rotationY", { duration: 0.8, ease: "power3" });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - 0.5) * 14);
          rx(-((e.clientY - r.top) / r.height - 0.5) * 10);
        };
        const leave = () => { rx(0); ry(0); };
        root.current!.addEventListener("pointermove", move);
        root.current!.addEventListener("pointerleave", leave);
        return () => {
          root.current?.removeEventListener("pointermove", move);
          root.current?.removeEventListener("pointerleave", leave);
        };
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden pb-20 pt-6 sm:pt-10 lg:pb-28">
      <div className="paper-grain pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[42rem] w-[42rem] rounded-full bg-sky/70 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -bottom-52 -left-40 h-[34rem] w-[34rem] rounded-full bg-butter/60 blur-3xl" aria-hidden />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
        <div className="relative z-10 text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-teal-ink shadow-sm ring-1 ring-ink/5"
          >
            <Award className="h-4 w-4 text-sun-deep" /> Award winning children&apos;s book author
          </motion.p>

          <h1 className="mt-6 text-[clamp(3rem,8.6vw,6.9rem)] font-semibold">
            <motion.span initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }} className="block">
              Stories that
            </motion.span>
            <motion.span initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} className="block">
              make little
            </motion.span>
            <motion.span initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} className="block">
              readers{" "}
              <span className="relative inline-grid overflow-hidden align-bottom">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={words[i]}
                    initial={{ y: "100%", rotate: 8, opacity: 0 }}
                    animate={{ y: "0%", rotate: 0, opacity: 1 }}
                    exit={{ y: "-100%", rotate: -8, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 22 }}
                    className={`col-start-1 row-start-1 ${wordColors[i]}`}
                    style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1' }}
                  >
                    {words[i]}
                  </motion.span>
                </AnimatePresence>
                <span className="invisible col-start-1 row-start-1">wonder.</span>
              </span>
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl lg:mx-0"
          >
            Hi, I&apos;m Sarah. I write picture books starring my son Jack, plus tiny stories for grown ups, from our home in Far North Queensland, where the dam out the back gets the occasional platypus.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <Link href="/books" className="btn btn-primary">Meet Jack&apos;s books <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/shop" className="btn btn-ghost">Visit the shop</Link>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="mx-auto mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-ink/10 pt-6 lg:mx-0"
          >
            {[
              ["400+", "copies shared with young readers"],
              ["6", "award honours for Jack's Noisy Day"],
              ["3", "Jack adventures and counting"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="font-display text-4xl font-semibold text-teal-deep sm:text-5xl">{n}</dt>
                <dd className="mt-1 text-xs leading-snug text-ink-soft sm:text-sm">{l}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[40rem] [perspective:1400px] lg:-mr-6">
          <div ref={stage} className="relative h-full w-full [transform-style:preserve-3d]">
            {sounds.map((s) => (
              <span
                key={s.t}
                className={`hero-sound absolute z-20 hidden rounded-full px-4 py-2 font-display text-lg font-bold shadow-[0_8px_0_0_rgba(23,35,59,.15)] sm:block ${s.c} ${s.pos}`}
                style={{ ["--r" as string]: s.r, animation: `float 6s ${s.d}s ease-in-out infinite`, transform: `rotate(${s.r}) translateZ(60px)` }}
                aria-hidden
              >
                {s.t}
              </span>
            ))}

            <div className="absolute inset-[12%] rounded-full bg-teal/25" style={{ borderRadius: "var(--radius-blob)" }} aria-hidden />

            {[
              { src: "/images/cover-noisy-day.webp", alt: "Jack's Noisy Day cover", cls: "left-[0%] top-[24%] w-[50%] -rotate-[10deg]", z: "z-10" },
              { src: "/images/cover-animal-day.webp", alt: "Jack's Animal Day cover", cls: "left-1/2 top-[13%] w-[60%] -translate-x-1/2", z: "z-30" },
              { src: "/images/cover-train-day.webp", alt: "Jack's Train Day cover", cls: "right-[0%] top-[27%] w-[50%] rotate-[11deg]", z: "z-20" },
            ].map((b, k) => (
              <div key={b.src} className={`hero-book hero-book-${k} absolute ${b.cls} ${b.z}`}>
                <div className="relative aspect-[1971/2000] overflow-hidden rounded-r-xl rounded-l-sm shadow-[0_40px_60px_-25px_rgba(23,35,59,.55),inset_6px_0_0_rgba(0,0,0,.08)] ring-1 ring-black/5">
                  <Image src={b.src} alt={b.alt} fill priority sizes="(min-width:1024px) 300px, 50vw" className="object-cover" />
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/20 to-transparent" />
                </div>
              </div>
            ))}

            <div className="hero-seal absolute right-[6%] top-[4%] z-40 w-[22%] [transform:translateZ(90px)]">
              <Image src="/images/award-firebird.webp" alt="Firebird Book Awards winner seal" width={240} height={240} className="animate-spin-slow drop-shadow-xl" />
            </div>

            <div className="hero-note absolute bottom-[3%] left-1/2 z-40 w-max -translate-x-1/2 text-center">
              <svg className="hero-arrow mx-auto mb-1 h-12 w-16 text-ink" viewBox="0 0 64 48" fill="none" aria-hidden>
                <path d="M8 44 C 18 20, 40 30, 52 6 M52 6 L44 10 M52 6 L54 15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="120" />
              </svg>
              <p className="flex items-center gap-1.5 font-hand text-2xl font-bold text-ink sm:text-[1.7rem]">
                <Sparkles className="h-5 w-5 text-sun-deep" /> Signed copies for Aussie readers
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
