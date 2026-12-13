import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/shop/ProductCard";
import { WordsUp, Reveal } from "@/components/ui/Reveal";

const pick = [2085, 227, 581, 1986, 2089, 516, 235, 600];

export function ShopPreview() {
  const list = pick.map((id) => products.find((p) => p.id === id)!);
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal><p className="eyebrow text-teal-deep">The shop</p></Reveal>
            <WordsUp text="Signed books, sent from Sarah's desk." className="mt-4 max-w-3xl text-[clamp(2.3rem,5vw,4rem)] font-semibold" />
          </div>
          <Reveal><Link href="/shop" className="btn btn-ghost">See everything <ArrowRight className="h-4 w-4" /></Link></Reveal>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {list.map((p, k) => <ProductCard key={p.id} product={p} index={k} />)}
        </div>
      </div>
    </section>
  );
}
