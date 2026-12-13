"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, Coffee } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";

const stars = Array.from({ length: 42 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  size: 2 + ((i * 7) % 4),
  delay: (i % 9) * 0.35,
}));

export function EverydayMagic() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".em-cover", { y: 120, rotate: -8, opacity: 0, duration: 1.3, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 70%" } });
        gsap.to(".em-cover", { yPercent: -8, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
        gsap.utils.toArray<HTMLElement>(".em-count").forEach((el) => {
          const end = Number(el.dataset.to);
          const o = { v: 0 };
          gsap.to(o, { v: end, duration: 1.8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 85%" }, onUpdate: () => { el.textContent = String(Math.round(o.v)); } });
        });
        gsap.to(".steam path", { strokeDashoffset: -80, duration: 3, repeat: -1, ease: "none" });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-plum py-24 text-paper sm:py-32">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {stars.map((s, k) => (
          <span key={k} className="absolute animate-twinkle rounded-full bg-butter" style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: `${s.delay}s` }} />
        ))}
        <div className="absolute -left-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-[#b0527a]/30 blur-3xl" />
        <div className="absolute -right-20 top-0 h-[26rem] w-[26rem] rounded-full bg-teal/20 blur-3xl" />
      </div>
      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative mx-auto w-full max-w-[24rem]">
          <svg className="steam absolute -top-16 left-1/2 z-10 h-24 w-24 -translate-x-1/2 text-blush/70" viewBox="0 0 100 100" fill="none" aria-hidden>
            <path d="M35 95c-12-14 12-22 0-38s10-24 0-40" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 12" />
            <path d="M60 95c-12-14 12-22 0-38s10-24 0-40" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 12" />
          </svg>
          <div className="em-cover relative aspect-[1707/2560] overflow-hidden rounded-r-2xl rounded-l-md shadow-[0_50px_100px_-30px_rgba(0,0,0,.7)] ring-1 ring-white/10">
            <Image src="/images/cover-everyday-magic.webp" alt="Everyday Magic book cover, a teacup on a soft pink background" fill sizes="(min-width:1024px) 400px, 80vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-4 rotate-6 rounded-2xl bg-butter px-4 py-3 text-ink shadow-xl sm:-right-10">
            <p className="font-hand text-2xl font-bold leading-none">Out now!</p>
          </div>
        </div>
        <div>
          <p className="eyebrow inline-flex items-center gap-2 text-blush"><Coffee className="h-4 w-4" /> For the grown ups</p>
          <h2 className="mt-4 text-[clamp(2.5rem,6vw,5rem)] font-semibold">Everyday Magic</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/80">
            A collection of tiny stories about the strange, surprising and sometimes magical moments hidden inside ordinary life. Each one is exactly 100 words, so you can read one while the kettle boils.
          </p>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4">
            {[["31", "tiny stories"], ["100", "words in every one"], ["31", "days to write them"]].map(([n, l], k) => (
              <div key={k} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <dt className="font-display text-4xl font-semibold text-butter sm:text-5xl"><span className="em-count" data-to={n}>{n}</span></dt>
                <dd className="mt-1 text-sm text-paper/70">{l}</dd>
              </div>
            ))}
          </dl>
          <blockquote className="mt-10 border-l-4 border-blush pl-5 font-display text-2xl leading-snug sm:text-3xl">
            &ldquo;A mini triumph in flash fiction.&rdquo;
            <footer className="mt-2 font-sans text-sm font-semibold text-paper/60">An early reviewer</footer>
          </blockquote>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/books/everyday-magic" className="btn btn-sun">Read more <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/shop/everyday-magic-paperback" className="btn bg-paper/10 text-paper ring-1 ring-paper/30 hover:bg-paper/20">Buy the paperback</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
