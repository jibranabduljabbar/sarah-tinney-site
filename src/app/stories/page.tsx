import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, GitBranch, Moon } from "lucide-react";
import { site } from "@/data/site";
import { summaries as posts } from "@/lib/posts";
import { PageHero } from "@/components/ui/PageHero";
import { PostCard } from "@/components/ui/PostCard";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = { title: "Stories", description: "Interactive fiction, flash fiction and short stories for grown ups by Sarah Tinney." };

export default function StoriesPage() {
  const fiction = posts.filter((p) => p.kind === "Fiction").slice(0, 6);
  return (
    <>
      <PageHero eyebrow="Stories for grown ups" title="Choose your next story." tint="bg-blush" intro="Interactive tales where every choice changes the ending, flash fiction in 100 words or less, and short stories with a twist." />

      <section className="pb-16">
        <div className="container-x grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <a href={site.links.nightFever} target="_blank" rel="noopener" className="group relative flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-[2.2rem] bg-[#12091a] p-8 text-paper sm:p-12">
              <div className="pointer-events-none absolute inset-0" aria-hidden>
                <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-[#7a1f3d] opacity-60 blur-3xl transition duration-700 group-hover:scale-125" />
                <div className="absolute bottom-0 left-10 h-72 w-72 rounded-full bg-teal/20 blur-3xl" />
                <Moon className="absolute right-10 top-10 h-24 w-24 text-butter/80" strokeWidth={1} />
              </div>
              <p className="eyebrow relative text-blush">Featured interactive story</p>
              <h2 className="relative mt-3 text-[clamp(3rem,7vw,5.6rem)] font-semibold">Night Fever</h2>
              <p className="relative mt-3 max-w-md text-xl text-paper/80">You&apos;ve been bitten. Every choice decides how this ends.</p>
              <span className="btn btn-sun relative mt-8 w-max">Start the story <ArrowUpRight className="h-4 w-4" /></span>
            </a>
          </Reveal>
          <div className="grid gap-6">
            <Reveal delay={0.1}>
              <a href={site.links.branchingTales} target="_blank" rel="noopener" className="group card-lift flex items-center gap-5 rounded-[2rem] bg-teal p-5">
                <span className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl"><Image src="/images/branching-tales.webp" alt="Branching Tales logo" fill sizes="112px" className="object-cover" /></span>
                <span>
                  <span className="eyebrow flex items-center gap-1.5 text-teal-ink"><GitBranch className="h-4 w-4" /> Branching Tales</span>
                  <span className="mt-1 block font-display text-2xl font-semibold leading-tight">Every choice leads somewhere different.</span>
                </span>
              </a>
            </Reveal>
            <Reveal delay={0.15}>
              <a href={site.links.allStories} target="_blank" rel="noopener" className="group card-lift flex h-full flex-col justify-between rounded-[2rem] bg-butter p-7">
                <span className="eyebrow text-[#7a5a00]">The story shop</span>
                <span className="mt-3 block font-display text-3xl font-semibold leading-tight">Collections and interactive stories to keep.</span>
                <span className="mt-6 inline-flex items-center gap-1.5 font-bold">Shop all stories <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[clamp(2.2rem,4.5vw,3.6rem)] font-semibold">Latest flash fiction</h2>
            <a href={site.links.substackSubscribe} target="_blank" rel="noopener" className="btn btn-ghost">Subscribe on Substack <ArrowUpRight className="h-4 w-4" /></a>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{fiction.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </div>
      </section>

      <section className="pb-8">
        <div className="container-x">
          <Link href="/books" className="group flex flex-col items-center justify-between gap-6 rounded-[2rem] bg-sky p-8 sm:flex-row sm:p-10">
            <span className="font-display text-3xl font-semibold">I also write children&apos;s books. Come and meet Jack.</span>
            <span className="btn btn-primary">Jack&apos;s adventures <ArrowUpRight className="h-4 w-4" /></span>
          </Link>
        </div>
      </section>
    </>
  );
}
