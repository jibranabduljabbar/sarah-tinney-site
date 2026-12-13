import type { Metadata } from "next";
import { summaries } from "@/lib/posts";
import { PageHero } from "@/components/ui/PageHero";
import { JournalGrid } from "@/components/ui/JournalGrid";

export const metadata: Metadata = { title: "Journal", description: "Flash fiction, behind the stories notes, monthly reflections and news from Sarah Tinney." };

export default function JournalPage() {
  return (
    <>
      <PageHero eyebrow="The journal" title="Little fictions, monthly reflections and the stories behind the stories." tint="bg-blush" />
      <section className="pb-20"><div className="container-x"><JournalGrid posts={summaries} /></div></section>
    </>
  );
}
