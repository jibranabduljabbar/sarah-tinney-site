import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { products, getProduct } from "@/data/products";
import { getBook } from "@/data/books";
import { ProductArt } from "@/components/shop/ProductArt";
import { ProductBuy } from "@/components/shop/ProductBuy";
import { ProductCard } from "@/components/shop/ProductCard";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  return p ? { title: `${p.title}, ${p.format}`, description: p.blurb, openGraph: { images: p.image ? [p.image] : [] } } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const book = getBook(product.book)!;
  const isColouring = product.title.includes("Colouring");
  const siblings = products.filter((p) => p.book === product.book && p.title === product.title);
  const related = products.filter((p) => p.book === product.book && p.title !== product.title).slice(0, 4);

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-8 sm:pt-12">
        <div className="pointer-events-none absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full blur-3xl" style={{ background: book.tint }} aria-hidden />
        <div className="container-x relative">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
            <Link href="/shop" className="hover:text-ink">Shop</Link> <span className="mx-1.5">/</span> <span className="text-ink">{product.title}</span>
          </nav>
          <div className="mt-8 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal scale>
              <ProductArt product={product} sizes="(min-width:1024px) 600px, 100vw" className="aspect-square w-full rounded-[2rem] shadow-[0_40px_80px_-45px_rgba(23,35,59,.6)]" />
            </Reveal>
            <div className="lg:pt-6">
              <p className="eyebrow" style={{ color: book.accent }}>{book.title}</p>
              <h1 className="mt-3 text-[clamp(2.4rem,5vw,4.2rem)] font-semibold">{product.title}</h1>
              <p className="mt-2 font-hand text-3xl" style={{ color: book.accent }}>{product.format}</p>
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">{product.blurb}</p>
              {product.note && <p className="mt-4 rounded-2xl bg-butter/70 px-4 py-3 text-sm font-medium">{product.note}</p>}
              <div className="mt-8"><ProductBuy product={product} siblings={siblings} /></div>
              {!isColouring && product.category.includes("picture-books") && (
                <Link href={`/books/${book.slug}`} className="mt-8 inline-flex items-center gap-2 font-bold text-teal-deep hover:underline">More about {book.title} <ArrowRight className="h-4 w-4" /></Link>
              )}
            </div>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="pb-12">
          <div className="container-x">
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold">Goes nicely with</h2>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {related.map((p, k) => <ProductCard key={p.id} product={p} index={k} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
