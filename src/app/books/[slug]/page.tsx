import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Quote, Palette } from "lucide-react";
import { books, getBook } from "@/data/books";
import { getProductById } from "@/data/products";
import { awards, noisyReviews } from "@/data/site";
import { Reveal, WordsUp } from "@/components/ui/Reveal";
import { TiltCover } from "@/components/books/TiltCover";
import { BuyBox } from "@/components/books/BuyBox";
import { SpreadScroller } from "@/components/books/SpreadScroller";

export function generateStaticParams() {
  return books.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const b = getBook(slug);
  if (!b) return {};
  return { title: b.title, description: `${b.subtitle}. ${b.summary[0]}`, openGraph: { images: [b.cover] } };
}

const noisyAwardsFull = [
  { org: "Firebird Book Awards", items: ["2nd Quarter 2024: Second Place, Children's Preschool Ages 2 to 4", "4th Quarter 2024: Winner, Best for Reading Aloud"] },
  { org: "Moonbeam Children's Book Awards", items: ["2024: Bronze (tie), Learning Order"] },
  { org: "Book Excellence Awards", items: ["2024: Finalist, Picture Book, Preschool"] },
  { org: "Story Monsters Approved", items: ["2024: Picture Books Fiction"] },
  { org: "Royal Dragonfly Book Awards", items: ["2024: Honorable Mention, Picture Books 5 and Under"] },
];

export default async function BookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) notFound();
  const options = book.productIds.map(getProductById).filter((p) => p !== undefined);
  const main = options.filter((o) => !o.title.includes("Colouring") && o.format !== "Bookmarks" && o.format !== "Printable" && o.id !== 235);
  const extras = options.filter((o) => !main.includes(o));
  const others = books.filter((b) => b.slug !== book.slug);
  const isNoisy = book.slug === "jacks-noisy-day";
  const ratio = book.slug === "everyday-magic" ? "1707/2560" : "1971/2000";

  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-8 sm:pt-14" style={{ background: `linear-gradient(180deg, ${book.tint} 0%, #fbf6ec 100%)` }}>
        <div className="paper-grain pointer-events-none absolute inset-0 opacity-50" aria-hidden />
        <div className="container-x relative">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
            <Link href="/books" className="hover:text-ink">Books</Link> <span className="mx-1.5">/</span> <span className="text-ink">{book.title}</span>
          </nav>
          <div className="mt-8 grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal scale className="mx-auto w-full max-w-[28rem] lg:sticky lg:top-28">
              <TiltCover src={book.cover} alt={`${book.title} cover`} ratio={ratio} priority />
            </Reveal>
            <div>
              <p className="eyebrow" style={{ color: book.accent }}>{book.series === "jack" ? "A Jack adventure" : "A Little Fictions collection"}</p>
              <WordsUp as="h1" text={book.title} className="mt-3 text-[clamp(2.8rem,7vw,5.6rem)] font-semibold" />
              <p className="mt-2 font-hand text-[2rem] leading-tight" style={{ color: book.accent }}>{book.subtitle}</p>
              <dl className="mt-6 flex flex-wrap gap-2.5 text-sm">
                {book.ages && <div className="rounded-full bg-white px-4 py-2 font-semibold ring-1 ring-ink/5"><dt className="inline text-ink-soft">Ages </dt><dd className="inline">{book.ages}</dd></div>}
                <div className="rounded-full bg-white px-4 py-2 font-semibold ring-1 ring-ink/5"><dt className="inline text-ink-soft">Written by </dt><dd className="inline">Sarah Tinney</dd></div>
                {book.illustrator && <div className="rounded-full bg-white px-4 py-2 font-semibold ring-1 ring-ink/5"><dt className="inline text-ink-soft">Illustrated by </dt><dd className="inline">{book.illustrator}</dd></div>}
              </dl>
              <p className="mt-8 font-display text-[1.7rem] leading-snug">{book.hook}</p>
              <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink-soft">
                {book.summary.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              </div>
              <div className="mt-8"><BuyBox options={main} amazon={book.amazon} accent={book.accent} /></div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-x">
          <WordsUp text="Why little readers love it" className="text-[clamp(2.2rem,4.5vw,3.6rem)] font-semibold" />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {book.features.map((f, k) => (
              <Reveal key={f} delay={k * 0.06}>
                <li className="card-lift flex h-full gap-4 rounded-[1.5rem] bg-white p-6 ring-1 ring-ink/5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-white" style={{ background: book.accent }}><Check className="h-5 w-5" /></span>
                  <span className="text-lg font-semibold leading-snug">{f}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {book.spreads.length > 0 && (
        <section className="pb-16 sm:pb-24">
          <div className="container-x flex flex-wrap items-end justify-between gap-4">
            <WordsUp text="Take a peek inside" className="text-[clamp(2.2rem,4.5vw,3.6rem)] font-semibold" />
            <p className="font-hand text-2xl text-ink-soft">Drag to flick through the pages</p>
          </div>
          <div className="mt-10"><SpreadScroller spreads={book.spreads} /></div>
        </section>
      )}

      {isNoisy && (
        <section className="bg-sky py-16 sm:py-24">
          <div className="container-x">
            <WordsUp text="Award winning noise" className="text-[clamp(2.2rem,4.5vw,3.6rem)] font-semibold" />
            <div className="mt-10 flex flex-wrap items-center gap-5">
              {awards.map((a) => (
                <Reveal key={a.name}><Image src={a.image} alt={`${a.name} seal`} width={110} height={110} className="h-24 w-24 object-contain transition hover:scale-110 hover:rotate-6 sm:h-28 sm:w-28" /></Reveal>
              ))}
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {noisyAwardsFull.map((a) => (
                <div key={a.org} className="rounded-[1.5rem] bg-white p-6">
                  <p className="font-display text-xl font-semibold">{a.org}</p>
                  <ul className="mt-2 space-y-1 text-ink-soft">{a.items.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
              ))}
            </div>
            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {noisyReviews.map((r) => (
                <figure key={r.source} className="rounded-[1.5rem] bg-paper p-7">
                  <Quote className="h-7 w-7 text-teal-deep" />
                  <blockquote className="mt-3 leading-relaxed">{r.text}</blockquote>
                  <figcaption className="mt-4 font-bold text-teal-ink">Review on {r.source}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {extras.length > 0 && (
        <section className="py-16 sm:py-24">
          <div className="container-x">
            <p className="eyebrow inline-flex items-center gap-2 text-teal-deep"><Palette className="h-4 w-4" /> Keep the fun going</p>
            <WordsUp text="Colouring, activities and extras" className="mt-3 text-[clamp(2.2rem,4.5vw,3.6rem)] font-semibold" />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {extras.map((p) => (
                <Link key={p.id} href={`/shop/${p.slug}`} className="group card-lift flex items-center gap-4 rounded-[1.5rem] bg-white p-4 ring-1 ring-ink/5">
                  <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl" style={{ background: p.swatch?.bg ?? book.tint }}>
                    {p.image && <Image src={p.image} alt="" fill sizes="80px" className="object-cover" />}
                  </span>
                  <span>
                    <span className="block font-semibold leading-snug group-hover:text-teal-deep">{p.title}</span>
                    <span className="text-sm text-ink-soft">{p.format}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="pb-8 pt-8">
        <div className="container-x">
          <p className="eyebrow text-teal-deep">More books</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/books/${o.slug}`} className="group card-lift flex items-center gap-5 rounded-[1.75rem] p-4" style={{ background: o.tint }}>
                <span className="relative h-28 w-24 shrink-0 overflow-hidden rounded-r-lg rounded-l-sm shadow-lg">
                  <Image src={o.cover} alt="" fill sizes="96px" className="object-cover" />
                </span>
                <span>
                  <span className="block font-display text-2xl font-semibold leading-tight">{o.title}</span>
                  <span className="mt-1 inline-flex items-center gap-1 text-sm font-bold" style={{ color: o.accent }}>Have a look <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
