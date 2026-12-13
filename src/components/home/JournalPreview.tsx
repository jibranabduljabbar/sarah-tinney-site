import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { summaries as posts } from "@/lib/posts";
import { PostCard } from "@/components/ui/PostCard";
import { Reveal, WordsUp } from "@/components/ui/Reveal";

export function JournalPreview() {
  const fiction = posts.filter((p) => p.kind === "Fiction").slice(0, 2);
  const news = posts.find((p) => p.kind === "News")!;
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal><p className="eyebrow text-teal-deep">From the journal</p></Reveal>
            <WordsUp text="Little fictions and big news." className="mt-4 text-[clamp(2.3rem,5vw,4rem)] font-semibold" />
          </div>
          <Reveal><Link href="/journal" className="btn btn-ghost">Read the journal <ArrowRight className="h-4 w-4" /></Link></Reveal>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          <Reveal className="h-full"><PostCard post={news} big /></Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
            {fiction.map((p, k) => <Reveal key={p.slug} delay={0.1 * (k + 1)} className="h-full"><PostCard post={p} /></Reveal>)}
          </div>
        </div>
      </div>
    </section>
  );
}
