import type { Metadata } from "next";
import { Suspense } from "react";
import { Download, Globe, PenLine } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ShopGrid } from "@/components/shop/ShopGrid";

export const metadata: Metadata = { title: "Shop", description: "Signed picture books, colouring and activity books, printables and Everyday Magic." };

export default function ShopPage() {
  return (
    <>
      <PageHero eyebrow="The shop" title="Fill a bookshelf." tint="bg-butter" intro="Signed copies posted from Far North Queensland, colouring books for rainy afternoons and printables you can download in a minute." >
        <ul className="mt-10 grid gap-3 sm:grid-cols-3">
          {[
            { icon: PenLine, t: "Signed by Sarah", d: "Physical books ship within Australia." },
            { icon: Download, t: "Instant downloads", d: "PDFs arrive by email, wherever you are." },
            { icon: Globe, t: "Outside Australia?", d: "Jack's books are on Amazon too." },
          ].map((x) => (
            <li key={x.t} className="flex items-start gap-3 rounded-2xl bg-white/80 p-4 ring-1 ring-ink/5">
              <x.icon className="mt-0.5 h-5 w-5 shrink-0 text-teal-deep" />
              <span><span className="block font-bold">{x.t}</span><span className="text-sm text-ink-soft">{x.d}</span></span>
            </li>
          ))}
        </ul>
      </PageHero>
      <section className="pb-20">
        <div className="container-x">
          <Suspense fallback={<div className="h-96" />}>
            <ShopGrid />
          </Suspense>
        </div>
      </section>
    </>
  );
}
