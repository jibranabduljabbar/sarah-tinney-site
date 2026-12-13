import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { type PostSummary, kindColor } from "@/lib/post-utils";
import { formatDate } from "@/lib/money";

export function PostCard({ post, big = false }: { post: PostSummary; big?: boolean }) {
  return (
    <Link href={`/journal/${post.slug}`} className="group card-lift flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-ink/5">
      <div className={`relative overflow-hidden bg-sky ${big ? "aspect-[16/10] lg:aspect-auto lg:min-h-[20rem] lg:flex-1" : "aspect-[4/3]"}`}>
        {post.cover ? (
          <Image src={post.cover} alt="" fill sizes={big ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 33vw, 100vw"} className="object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <div className="grid h-full place-items-center font-script text-6xl text-teal-ink">Sarah Tinney</div>
        )}
        <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold ${kindColor[post.kind]}`}>{post.kind}</span>
        <span className="absolute bottom-4 right-4 grid h-11 w-11 translate-y-3 place-items-center rounded-full bg-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
      <div className={`flex flex-col p-6 ${big ? "" : "flex-1"}`}>
        <p className="text-sm text-ink-soft">{formatDate(post.date)} · {post.teaser ? "Read on Substack" : `${post.minutes} min read`}</p>
        <h3 className={`mt-2 font-semibold leading-tight transition-colors group-hover:text-teal-deep ${big ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{post.title}</h3>
        {post.excerpt && <p className="mt-3 line-clamp-3 text-ink-soft">{post.excerpt}</p>}
      </div>
    </Link>
  );
}
