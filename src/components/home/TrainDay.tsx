"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, TrainFront } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";

const stops = [
  { name: "Puffing Billy", where: "Victoria", line: "Legs dangling out of the windows, just like everyone else." },
  { name: "Kuranda Scenic Railway", where: "Far North Queensland", line: "Spotting waterfalls as the train winds up the range." },
  { name: "Atherton Herberton Historic Railway", where: "Far North Queensland", line: "Helping the volunteers, which happens to be Sarah's other job." },
];

function Train() {
  return (
    <svg viewBox="0 0 420 130" className="h-auto w-[16rem] sm:w-[22rem] lg:w-[30rem] short:w-[21rem]" aria-hidden>
      <g className="train-smoke">
        <circle className="puff" cx="352" cy="18" r="10" fill="white" />
        <circle className="puff" cx="366" cy="8" r="7" fill="white" />
        <circle className="puff" cx="340" cy="6" r="6" fill="white" />
      </g>
      {/* carriages */}
      {[0, 1].map((k) => (
        <g key={k} transform={`translate(${k * 118} 0)`}>
          <rect x="6" y="48" width="104" height="52" rx="10" fill={k ? "#f2994a" : "#9db23a"} stroke="#17233b" strokeWidth="4" />
          <rect x="18" y="58" width="22" height="20" rx="5" fill="#cdeef2" stroke="#17233b" strokeWidth="3" />
          <rect x="47" y="58" width="22" height="20" rx="5" fill="#cdeef2" stroke="#17233b" strokeWidth="3" />
          <rect x="76" y="58" width="22" height="20" rx="5" fill="#cdeef2" stroke="#17233b" strokeWidth="3" />
          <rect x="2" y="42" width="112" height="9" rx="4" fill="#17233b" />
          <g className="wheel">
            <circle cx="28" cy="106" r="12" fill="#17233b" /><path d="M28 96v20M18 106h20" stroke="#fbf6ec" strokeWidth="3" />
          </g>
          <g className="wheel">
            <circle cx="88" cy="106" r="12" fill="#17233b" /><path d="M88 96v20M78 106h20" stroke="#fbf6ec" strokeWidth="3" />
          </g>
          <rect x="108" y="84" width="14" height="6" fill="#17233b" />
        </g>
      ))}
      {/* engine */}
      <g transform="translate(236 0)">
        <rect x="4" y="34" width="66" height="66" rx="10" fill="#2f8fcf" stroke="#17233b" strokeWidth="4" />
        <rect x="16" y="46" width="40" height="26" rx="6" fill="#cdeef2" stroke="#17233b" strokeWidth="3" />
        <circle cx="34" cy="58" r="7" fill="#f2c9a0" /><path d="M27 56c3-8 12-8 14 0" fill="#7a4a24" />
        <rect x="0" y="26" width="76" height="12" rx="5" fill="#d9692a" stroke="#17233b" strokeWidth="4" />
        <rect x="66" y="58" width="92" height="42" rx="14" fill="#2f8fcf" stroke="#17233b" strokeWidth="4" />
        <rect x="104" y="28" width="18" height="32" rx="4" fill="#17233b" />
        <rect x="98" y="22" width="30" height="10" rx="4" fill="#d9692a" stroke="#17233b" strokeWidth="3" />
        <circle cx="156" cy="80" r="8" fill="#ffe9a8" stroke="#17233b" strokeWidth="3" />
        <path d="M150 100l18 10H140z" fill="#d9692a" stroke="#17233b" strokeWidth="3" strokeLinejoin="round" />
        {[30, 92, 132].map((cx) => (
          <g key={cx} className="wheel">
            <circle cx={cx} cy="104" r={cx === 30 ? 16 : 13} fill="#17233b" />
            <path d={`M${cx} ${104 - 11}v22M${cx - 11} 104h22`} stroke="#fbf6ec" strokeWidth="3" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function TrainDay() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".puff", { y: -26, x: -18, scale: 2.2, opacity: 0, duration: 1.6, stagger: { each: 0.5, repeat: -1 }, ease: "power1.out" });
      });
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: ".train-pin", start: "top top", end: "+=1600", scrub: 0.6, pin: true, anticipatePin: 1 },
        });
        tl.fromTo(".train-mover", { xPercent: -10, x: "-30vw" }, { x: "75vw", xPercent: 0, ease: "none", duration: 1 }, 0)
          .to(".wheel", { rotate: 1440, transformOrigin: "50% 50%", ease: "none", duration: 1 }, 0)
          .to(".train-hills", { xPercent: -12, ease: "none", duration: 1 }, 0);
        gsap.utils.toArray<HTMLElement>(".train-stop").forEach((el, k) => {
          tl.fromTo(el, { opacity: 0.25, y: 30, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.12, ease: "back.out(2)" }, 0.12 + k * 0.28);
          tl.to(el.querySelector(".stop-dot"), { backgroundColor: "#f2994a", scale: 1.3, duration: 0.06 }, 0.14 + k * 0.28);
        });
      });
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".train-mover", { x: "-70vw" }, { x: "60vw", ease: "none", scrollTrigger: { trigger: ".train-track", start: "top bottom", end: "bottom top", scrub: 0.5 } });
        gsap.to(".wheel", { rotate: 1080, transformOrigin: "50% 50%", ease: "none", scrollTrigger: { trigger: ".train-track", start: "top bottom", end: "bottom top", scrub: 0.5 } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-[#e3f0f8]">
      <div className="train-pin relative flex min-h-[100dvh] flex-col justify-center overflow-hidden py-24 lg:py-10">
        <div className="pointer-events-none absolute right-[8%] top-[12%] h-28 w-28 rounded-full bg-butter shadow-[0_0_80px_30px_rgba(255,233,168,.6)]" aria-hidden />
        <div className="container-x relative grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow inline-flex items-center gap-2 text-[#1f6fa3]"><TrainFront className="h-4 w-4" /> Jack&apos;s Train Day</p>
            <h2 className="mt-4 text-[clamp(2.5rem,6vw,5rem)] font-semibold short:text-[3.2rem]">All aboard for an Australian adventure.</h2>
          </div>
          <div>
            <p className="text-lg leading-relaxed text-ink-soft">
              Jack really loves trains. Big trains, little trains, old trains, and solar powered ones too. Ride along with him on some of Australia&apos;s most iconic railways.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/books/jacks-train-day" className="btn btn-primary">Climb aboard <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/shop/jacks-train-day-hardcover" className="btn btn-ghost">Buy a ticket (well, a book)</Link>
            </div>
          </div>
        </div>

        <div className="train-track relative mt-14 lg:mt-16 short:mt-6">
          <svg className="train-hills pointer-events-none absolute -bottom-6 left-0 h-40 w-[130%] text-leaf/40" viewBox="0 0 1600 160" preserveAspectRatio="none" aria-hidden>
            <path d="M0 160V90c120-60 260-80 380-30s260 50 400-10 300-70 440-20 260 40 380 0v130Z" fill="currentColor" />
          </svg>
          <div className="train-mover relative z-10 w-max will-change-transform">
            <Train />
          </div>
          <div className="relative z-0 -mt-2 h-4 bg-[repeating-linear-gradient(90deg,#7a5232_0_10px,transparent_10px_34px)]" />
          <div className="relative h-1.5 bg-ink" />
        </div>

        <div className="container-x relative mt-12 grid gap-4 md:grid-cols-3 short:mt-7">
          {stops.map((s, k) => (
            <div key={s.name} className="train-stop relative rounded-[1.6rem] bg-white p-6 short:p-4 shadow-[0_20px_40px_-30px_rgba(23,35,59,.5)]">
              <span className="stop-dot absolute -top-2.5 left-6 h-5 w-5 rounded-full bg-[#2f8fcf] ring-4 ring-[#e3f0f8]" />
              <p className="eyebrow text-[#1f6fa3]">Stop {k + 1} · {s.where}</p>
              <p className="mt-2 font-display text-2xl font-semibold leading-tight">{s.name}</p>
              <p className="mt-2 text-ink-soft">{s.line}</p>
            </div>
          ))}
        </div>

      </div>
      <div className="relative overflow-hidden pb-24">
        <div className="container-x relative grid items-center gap-6 sm:grid-cols-2 lg:flex">
          {[["/images/train-savannahlander.webp", "Jack on the Savannahlander"], ["/images/train-west-coast.webp", "A steam train in the West Coast Wilderness"]].map(([src, alt], k) => (
            <div key={src} className={`card-lift relative aspect-[1290/652] w-full max-w-[30rem] overflow-hidden rounded-2xl ring-4 ring-white ${k ? "rotate-2" : "-rotate-2"}`}>
              <Image src={src} alt={alt} fill sizes="(min-width:768px) 480px, 90vw" className="object-cover" />
            </div>
          ))}
          <p className="self-center text-center font-hand text-3xl leading-tight text-ink/80 sm:col-span-2 lg:text-left">Peek inside: real <br className="hidden lg:block" />railways, drawn by <br className="hidden lg:block" />Ricky Audi</p>
        </div>
      </div>
    </section>
  );
}
