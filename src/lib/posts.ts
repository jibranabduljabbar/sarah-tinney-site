import data from "@/data/posts.json";
import type { PostKind, PostSummary } from "./post-utils";

export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  kind: PostKind;
  cover: string | null;
  minutes: number;
  html: string;
};

export const posts = (data as Post[]).slice().sort((a, b) => (a.date < b.date ? 1 : -1));
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
/** Posts that are only a one line teaser here; the full story lives on Substack. */
export const isTeaser = (p: Post) => p.html.replace(/<[^>]+>/g, "").trim().length < 140;
/** Light version for cards, without the article body. */
export const summarise = (p: Post): PostSummary => ({ slug: p.slug, title: p.title, date: p.date, excerpt: p.excerpt, kind: p.kind, cover: p.cover, minutes: p.minutes, teaser: isTeaser(p) });
export const summaries = posts.map(summarise);
export { kindColor } from "./post-utils";
