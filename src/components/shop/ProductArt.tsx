import Image from "next/image";
import { Bookmark, Palette, Puzzle } from "lucide-react";
import type { Product } from "@/data/products";

const icons = { puzzle: Puzzle, palette: Palette, bookmark: Bookmark };

export function ProductArt({ product, sizes = "(min-width: 1024px) 25vw, 50vw", className = "" }: { product: Product; sizes?: string; className?: string }) {
  if (product.image) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={product.image} alt={`${product.title}, ${product.format}`} fill sizes={sizes} className="object-cover" />
      </div>
    );
  }
  const s = product.swatch!;
  const Icon = icons[s.icon];
  return (
    <div className={`relative grid place-items-center overflow-hidden ${className}`} style={{ background: s.bg, color: s.fg }}>
      <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full opacity-30" style={{ background: s.fg }} />
      <div className="absolute -bottom-10 -left-8 h-36 w-36 rounded-full opacity-15" style={{ background: s.fg }} />
      <div className="relative flex flex-col items-center gap-2 px-4 text-center">
        <Icon className="h-[22%] min-h-8 w-auto" strokeWidth={1.6} />
        <span className="font-display text-[clamp(1rem,2.2vw,1.5rem)] leading-tight">{product.title}</span>
        <span className="font-hand text-xl">{product.format}</span>
      </div>
    </div>
  );
}
