import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PawPrint } from "lucide-react";
import { getBook } from "@/data/books";
import { Reveal, WordsUp } from "@/components/ui/Reveal";
import { ClueCards } from "./ClueCards";

export function AnimalDay() {
  const book = getBook("jacks-animal-day")!;
  return (
    <section className="relative overflow-hidden bg-[#eef3d6] py-24 sm:py-32">
      <svg className="pointer-events-none absolute -left-10 top-10 h-64 w-64 text-leaf/30" viewBox="0 0 200 200" aria-hidden>
        <path d="M100 10c30 40 60 50 80 90-30 10-60 50-80 90-20-40-50-80-80-90 20-40 50-50 80-90Z" fill="currentColor" />
      </svg>
      <div className="container-x relative grid items-center gap-20 lg:grid-cols-2 lg:gap-12">
        <div>
          <Reveal>
            <p className="eyebrow inline-flex items-center gap-2 text-leaf-deep"><PawPrint className="h-4 w-4" /> Jack&apos;s newest adventure</p>
          </Reveal>
          <WordsUp as="h2" text="A new neighbour has moved in. Who could it be?" className="mt-4 text-[clamp(2.4rem,5.4vw,4.4rem)] font-semibold" />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              Jack and his best friend Quoll love exploring the Australian bush and learning about the incredible animals that live around them. Today they&apos;re off to meet the newest animal in the neighbourhood. There&apos;s just one problem: they have no idea who it is.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
              {book.features.slice(0, 4).map((f) => (
                <li key={f} className="flex gap-2.5 rounded-2xl bg-white/70 p-3 text-[0.95rem] font-medium">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-leaf text-[0.65rem] text-ink">✓</span>
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.2} className="mt-9 flex flex-wrap items-center gap-4">
            <Link href={`/books/${book.slug}`} className="btn btn-primary">Discover the book <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/shop/jacks-animal-day-hardcover" className="btn btn-ghost">Buy a copy</Link>
            <span className="flex items-center gap-3 text-sm text-ink-soft">
              <Image src="/images/cover-animal-day.webp" alt="" width={44} height={44} className="rounded-md shadow" /> Ages {book.ages}
            </span>
          </Reveal>
        </div>
        <Reveal scale className="pb-12">
          <ClueCards cards={book.spreads} accent={book.accent} />
        </Reveal>
      </div>
    </section>
  );
}
