import Image from "next/image";
import Link from "next/link";
import { Gift, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function FreebiesBand() {
  return (
    <section className="pb-8">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-teal px-6 py-14 text-ink sm:px-12 lg:px-16">
            <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-white/20" aria-hidden />
            <div className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-teal-deep/30" aria-hidden />
            <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
              <div>
                <p className="eyebrow inline-flex items-center gap-2 text-teal-ink"><Gift className="h-4 w-4" /> Freebies</p>
                <h2 className="mt-4 text-[clamp(2.3rem,5vw,4rem)] font-semibold">Free stories and printables, on the house.</h2>
                <p className="mt-5 max-w-lg text-lg text-ink/80">52 alphabet mazes for little hands, and short stories for your coffee break. Pop in your email and they&apos;re yours.</p>
                <Link href="/freebies" className="btn btn-primary mt-8">Grab your freebies <ArrowRight className="h-4 w-4" /></Link>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                <div className="card-lift rotate-[-3deg] overflow-hidden rounded-3xl bg-white p-2.5">
                  <div className="relative aspect-[1200/700] overflow-hidden rounded-2xl"><Image src="/images/free-mazes.webp" alt="52 Alphabet Mazes printable" fill sizes="300px" className="object-cover" /></div>
                  <p className="px-2 pb-1 pt-3 font-bold">52 Alphabet Mazes</p>
                  <p className="px-2 pb-2 text-sm text-ink-soft">For little ones</p>
                </div>
                <div className="card-lift mt-10 rotate-[3deg] overflow-hidden rounded-3xl bg-white p-2.5">
                  <div className="relative aspect-[1250/2000] max-h-56 w-full overflow-hidden rounded-2xl"><Image src="/images/free-coffee-break.webp" alt="7 Stories for Your Coffee Break cover" fill sizes="300px" className="object-cover object-top" /></div>
                  <p className="px-2 pb-1 pt-3 font-bold">7 Stories for Your Coffee Break</p>
                  <p className="px-2 pb-2 text-sm text-ink-soft">For grown ups</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
