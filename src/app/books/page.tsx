import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { books } from "@/data/books";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCover } from "@/components/books/TiltCover";

export const metadata: Metadata = { title: "Books", description: "Jack's Noisy Day, Jack's Train Day, Jack's Animal Day and Everyday Magic by Sarah Tinney." };

export default function BooksPage() {
  return (
    <>
      <PageHero eyebrow="The books" title="Picture books for little ones. Tiny stories for the rest of us." intro="Jack loves trains, sounds and exploring the world. His books are made to be fun, interactive and easy to enjoy together. And when the little ones are asleep, there's Everyday Magic." />
      <div className="space-y-6 pb-10">
        {books.map((b, k) => (
          <section key={b.slug} className="py-10 sm:py-16" style={{ background: k % 2 ? "transparent" : b.tint }}>
            <div className={`container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${k % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <Reveal scale className="mx-auto w-full max-w-[26rem]">
                <TiltCover src={b.cover} alt={`${b.title} cover`} ratio={b.slug === "everyday-magic" ? "1707/2560" : "1971/2000"} priority={k === 0} />
              </Reveal>
              <Reveal>
                <p className="eyebrow" style={{ color: b.accent }}>{b.series === "jack" ? `Jack's adventures · Ages ${b.ages}` : "For grown ups"}</p>
                <h2 className="mt-3 text-[clamp(2.4rem,5vw,4.2rem)] font-semibold">{b.title}</h2>
                <p className="mt-2 font-hand text-3xl" style={{ color: b.accent }}>{b.subtitle}</p>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{b.summary[0]}</p>
                <p className="mt-4 max-w-xl font-display text-2xl leading-snug">{b.hook}</p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link href={`/books/${b.slug}`} className="btn btn-primary">Learn more <ArrowRight className="h-4 w-4" /></Link>
                  <Link href={`/shop?book=${b.slug}`} className="btn btn-ghost">Shop this book</Link>
                </div>
              </Reveal>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
