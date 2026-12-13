import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { posts, getPost, isTeaser, kindColor, summarise } from "@/lib/posts";
import { site } from "@/data/site";
import { formatDate } from "@/lib/money";
import { PostCard } from "@/components/ui/PostCard";
import { NewsletterForm } from "@/components/ui/NewsletterForm";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  return p ? { title: p.title, description: p.excerpt, openGraph: { images: p.cover ? [p.cover] : [] } } : {};
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const teaser = isTeaser(post);
  const more = posts.filter((p) => p.slug !== post.slug && p.kind === post.kind).slice(0, 3);
  // The cover usually repeats as the first image in the body, so skip that one.
  const html = post.cover ? post.html.replace(new RegExp(`<figure><img src="${post.cover}"[^>]*/></figure>`), "") : post.html;

  return (
    <article className="pb-10 pt-8 sm:pt-12">
      <div className="container-x max-w-4xl">
        <Link href="/journal" className="inline-flex items-center gap-2 text-sm font-bold text-ink-soft hover:text-ink"><ArrowLeft className="h-4 w-4" /> All journal posts</Link>
        <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-ink-soft">
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${kindColor[post.kind]}`}>{post.kind}</span>
          <span>{formatDate(post.date)}</span>
          <span>·</span>
          <span>by Sarah Tinney</span>
        </div>
        <h1 className="mt-4 text-[clamp(2.6rem,6.5vw,5rem)] font-semibold">{post.title}</h1>
      </div>
      {post.cover && (
        <div className="container-x mt-10 max-w-5xl">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] bg-paper-2 shadow-[0_40px_80px_-50px_rgba(23,35,59,.7)]">
            <Image src={post.cover} alt="" fill sizes="60vw" className="scale-110 object-cover opacity-60 blur-2xl" aria-hidden />
            <Image src={post.cover} alt="" fill priority sizes="(min-width:1024px) 1000px, 100vw" className="object-contain" />
          </div>
        </div>
      )}
      <div className="container-x mt-12 max-w-3xl">
        {teaser ? (
          <div className="rounded-[2rem] bg-white p-8 text-center ring-1 ring-ink/5 sm:p-12">
            <p className="font-display text-3xl leading-snug">{post.excerpt}</p>
            <p className="mt-4 text-ink-soft">This story lives on Sarah&apos;s Substack, where new flash fiction lands every week.</p>
            <a href={site.links.substack} target="_blank" rel="noopener" className="btn btn-primary mt-8">Read it on Substack <ArrowUpRight className="h-4 w-4" /></a>
          </div>
        ) : (
          <div className="prose-story" dangerouslySetInnerHTML={{ __html: html }} />
        )}
        <div className="mt-16 rounded-[2rem] bg-sky p-8 sm:p-10">
          <p className="font-display text-3xl">Enjoyed that?</p>
          <p className="mt-2 text-ink-soft">Get the next story in your inbox.</p>
          <div className="mt-6"><NewsletterForm list="grownups" /></div>
        </div>
      </div>
      {more.length > 0 && (
        <div className="container-x mt-20">
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold">Keep reading</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{more.map((p) => <PostCard key={p.slug} post={summarise(p)} />)}</div>
        </div>
      )}
    </article>
  );
}
