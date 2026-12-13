import Image from "next/image";
import { awards } from "@/data/site";

export function AwardMarquee() {
  const row = [...awards, ...awards];
  return (
    <section aria-label="Awards" className="relative -rotate-1 overflow-hidden border-y-2 border-ink bg-butter py-5">
      <div className="flex w-max animate-marquee items-center gap-10 hover:[animation-play-state:paused]">
        {row.map((a, k) => (
          <div key={k} className="flex shrink-0 items-center gap-4" aria-hidden={k >= awards.length}>
            <Image src={a.image} alt="" width={64} height={64} className="h-14 w-14 object-contain" />
            <div className="leading-tight">
              <p className="font-display text-xl font-semibold">{a.name}</p>
              <p className="text-sm text-ink-soft">{a.detail}</p>
            </div>
            <span className="ml-6 text-2xl text-teal-deep" aria-hidden>✺</span>
          </div>
        ))}
      </div>
    </section>
  );
}
