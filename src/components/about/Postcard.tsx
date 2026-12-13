"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";

type Token = string | { w: string; mark: string };

const quote: Token[] = [
  "I'm", "so", "excited", "to", "share", "my", { w: "stories", mark: "bg-sun/90" },
  "with", "you", "and", "inspire", "young", "readers", "to", "learn", "through",
  { w: "play", mark: "bg-teal/90" }, "and", { w: "imagination.", mark: "bg-[#b0527a]/90" },
];
const trail = "M-40 800 C 200 700, 320 860, 560 760 S 760 520, 900 560 S 1000 380, 960 300";
const plain = quote.map((t) => (typeof t === "string" ? t : t.w)).join(" ");

const stickers = [
  { t: "Read!", c: "bg-butter text-ink", pos: "right-[14%] top-[40%]", r: "-7deg", d: 0 },
  { t: "Play!", c: "bg-leaf text-ink", pos: "right-[5%] top-[60%]", r: "6deg", d: 1.2 },
  { t: "Imagine!", c: "bg-blush text-ink", pos: "right-[20%] top-[72%]", r: "-4deg", d: 2.1 },
];

export function Postcard() {
  const root = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".pc-bg", { scale: 1.18, yPercent: -4 }, { scale: 1, yPercent: 4, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });

        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 65%" } });
        tl.from(".pc-trail", { strokeDashoffset: 1, duration: 1.8, ease: "power2.inOut" }, 0)
          .from(".pc-plane", { x: -260, y: 120, rotate: -30, opacity: 0, duration: 1.8, ease: "power2.inOut" }, 0)
          .from(".pc-stamp", { scale: 1.8, rotate: -25, opacity: 0, duration: 0.7, ease: "back.out(2.2)" }, 0.5)
          .from(".pc-postmark", { scale: 0.4, opacity: 0, duration: 0.5, ease: "power3.out" }, 0.95)
          .from(".pc-sticker", { scale: 0, opacity: 0, duration: 0.6, stagger: 0.12, ease: "back.out(2)" }, 1)
          .from(".pc-heart", { strokeDashoffset: 120, duration: 0.9, ease: "power2.out" }, 1.9)
          .from(".pc-sign", { clipPath: "inset(0 100% 0 0)", duration: 1.2, ease: "power2.inOut" }, 2)
          .from(".pc-swoosh", { strokeDashoffset: 300, duration: 0.9, ease: "power2.out" }, 2.7);

        const card = root.current!.querySelector<HTMLElement>(".pc-card")!;
        const fx = gsap.quickTo(".pc-drift", "x", { duration: 1, ease: "power3" });
        const fy = gsap.quickTo(".pc-drift", "y", { duration: 1, ease: "power3" });
        const move = (e: PointerEvent) => {
          const r = card.getBoundingClientRect();
          fx(((e.clientX - r.left) / r.width - 0.5) * 30);
          fy(((e.clientY - r.top) / r.height - 0.5) * 20);
        };
        const leave = () => { fx(0); fy(0); };
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
        return () => {
          card.removeEventListener("pointermove", move);
          card.removeEventListener("pointerleave", leave);
        };
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1440px] px-3 sm:px-5">
        <div className="pc-card relative isolate overflow-hidden rounded-[2rem] bg-ink text-paper shadow-[0_50px_100px_-50px_rgba(23,35,59,.8)] sm:rounded-[2.75rem]">
          <div className="pc-bg absolute inset-0 -z-20">
            <Image src="/images/tablelands.webp" alt="Rolling green hills under a big blue sky in Far North Queensland" fill sizes="100vw" className="object-cover object-bottom" />
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/85 via-ink/45 to-ink/0" aria-hidden />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/60 via-ink/10 to-transparent" aria-hidden />

          <svg className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 1400 900" preserveAspectRatio="none" fill="none" aria-hidden>
            <defs>
              <mask id="pc-trail-mask" maskUnits="userSpaceOnUse">
                <path className="pc-trail" d={trail} stroke="#fff" strokeWidth="14" pathLength={1} strokeDasharray="1" />
              </mask>
            </defs>
            <path d={trail} mask="url(#pc-trail-mask)" stroke="#ffe9a8" strokeOpacity=".6" strokeWidth="3" strokeLinecap="round" strokeDasharray="10 14" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="pc-drift pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
            <svg className="pc-plane absolute left-[66%] top-[24%] h-16 w-16 rotate-[-18deg] text-paper drop-shadow-lg" viewBox="0 0 64 64" fill="none">
              <path d="M4 30 60 6 44 58 30 38Z" fill="currentColor" />
              <path d="M60 6 30 38l-4 18 10-12" fill="#cdeef2" />
              <path d="M4 30 60 6 44 58 30 38Z" stroke="#17233b" strokeOpacity=".25" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
            {stickers.map((s) => (
              <span
                key={s.t}
                className={`pc-sticker absolute rounded-full px-4 py-2 font-display text-lg font-bold shadow-[0_8px_0_0_rgba(0,0,0,.18)] ${s.c} ${s.pos}`}
                style={{ ["--r" as string]: s.r, animation: `float 6s ${s.d}s ease-in-out infinite` }}
              >
                {s.t}
              </span>
            ))}
          </div>

          <div className="absolute right-5 top-5 hidden sm:block lg:right-10 lg:top-10" aria-hidden>
            <div className="pc-stamp rotate-[7deg] drop-shadow-[0_14px_20px_rgba(0,0,0,.35)]">
              <div className="stamp w-32 bg-paper lg:w-40">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image src="/images/sarah-and-jack.webp" alt="" fill sizes="160px" className="object-cover" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent px-2 pb-1.5 pt-6 text-paper">
                    <p className="font-display text-xl font-bold leading-none">$1</p>
                    <p className="text-[0.55rem] font-bold uppercase tracking-[0.2em]">Australia</p>
                  </div>
                </div>
              </div>
            </div>
            <svg className="pc-postmark absolute -bottom-8 -left-14 h-28 w-28 text-paper/80 lg:-left-16 lg:h-32 lg:w-32" viewBox="0 0 120 120">
              <defs><path id="pc-ring" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" /></defs>
              <g className="origin-center animate-spin-slow">
                <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="60" cy="60" r="32" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <text fill="currentColor" fontSize="9" fontWeight="700" style={{ fontFamily: "var(--font-sans)" }}>
                  <textPath href="#pc-ring" textLength="270" lengthAdjust="spacing">FAR NORTH QUEENSLAND • WITH LOVE • </textPath>
                </text>
              </g>
              <text x="60" y="58" textAnchor="middle" fill="currentColor" fontSize="15" fontWeight="800" style={{ fontFamily: "var(--font-display)" }}>FNQ</text>
              <text x="60" y="73" textAnchor="middle" fill="currentColor" fontSize="7.5" fontWeight="700" letterSpacing="1.2" style={{ fontFamily: "var(--font-sans)" }}>AUSTRALIA</text>
            </svg>
          </div>

          <div className="relative px-6 pb-[clamp(11rem,26vw,22rem)] pt-14 sm:px-12 sm:pt-20 lg:px-20 lg:pt-24">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: reduce ? 0 : 0.7 }}
              className="eyebrow inline-flex items-center gap-2 rounded-full bg-paper/10 px-4 py-2 text-butter ring-1 ring-paper/20 backdrop-blur-md"
            >
              <MapPin className="h-4 w-4" /> A note from Sarah
            </motion.p>

            <div className="relative mt-12 max-w-4xl sm:mt-16">
              <span className="pointer-events-none absolute -left-2 -top-12 select-none font-display text-[7rem] leading-none text-butter/30 sm:-left-6 sm:-top-16 sm:text-[10rem]" aria-hidden>
                &ldquo;
              </span>
              <motion.p
                className="relative font-display text-[clamp(2rem,4.6vw,4rem)] font-semibold leading-[1.08] tracking-[-0.02em] [font-variation-settings:'SOFT'_100,'WONK'_1]"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                transition={{ staggerChildren: reduce ? 0 : 0.045 }}
                aria-label={plain}
              >
                {quote.map((t, k) => {
                  const word = typeof t === "string" ? t : t.w;
                  return (
                    <span key={k} className="inline-block overflow-hidden pb-[0.14em] align-bottom" aria-hidden>
                      <motion.span
                        className="relative isolate inline-block"
                        variants={{ hidden: { y: "110%", rotate: 5 }, show: { y: "0%", rotate: 0, transition: { duration: reduce ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] } } }}
                      >
                        {typeof t !== "string" && (
                          <motion.span
                            className={`absolute inset-x-[-0.06em] bottom-[0.06em] -z-10 h-[0.36em] origin-left -rotate-1 rounded-[0.2em] ${t.mark}`}
                            variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: reduce ? { duration: 0 } : { duration: 0.6, delay: 0.9, ease: [0.65, 0, 0.35, 1] } } }}
                          />
                        )}
                        {word}
                      </motion.span>
                      {k < quote.length - 1 ? "\u00a0" : ""}
                    </span>
                  );
                })}
              </motion.p>
            </div>

            <div className="mt-10 flex flex-wrap items-end gap-x-8 gap-y-4">
              <p className="flex items-center gap-3 font-hand text-[clamp(1.8rem,3vw,2.4rem)] font-bold text-butter">
                Thanks for being here!
                <svg className="h-9 w-9 shrink-0 text-sun" viewBox="0 0 40 40" fill="none" aria-hidden>
                  <path className="pc-heart" d="M20 34C8 25 4 18 6 12c2-6 10-7 14-1 4-6 12-5 14 1 2 6-2 13-14 22Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="120" />
                </svg>
              </p>
              <div className="relative">
                <p className="pc-sign font-script text-[clamp(3.2rem,6vw,5rem)] leading-none text-paper">Sarah</p>
                <svg className="absolute -bottom-3 left-0 h-5 w-full text-butter" viewBox="0 0 200 20" preserveAspectRatio="none" fill="none" aria-hidden>
                  <path className="pc-swoosh" d="M4 14C60 4 130 4 196 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="300" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
