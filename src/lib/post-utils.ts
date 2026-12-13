export type PostKind = "Fiction" | "Behind the Stories" | "News" | "Notes";

export type PostSummary = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  kind: PostKind;
  cover: string | null;
  minutes: number;
  teaser: boolean;
};

export const kindColor: Record<PostKind, string> = {
  Fiction: "bg-blush text-[#7a2f52]",
  "Behind the Stories": "bg-sky text-teal-ink",
  News: "bg-butter text-[#7a5a00]",
  Notes: "bg-[#eef3d6] text-leaf-deep",
};
