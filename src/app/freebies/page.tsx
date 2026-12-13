import type { Metadata } from "next";
import Image from "next/image";
import { Baby, Coffee } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = { title: "Freebies", description: "Free printable alphabet mazes for children and free short stories for adults." };

export default function FreebiesPage() {
  return (
    <>
      <PageHero eyebrow="Freebies" title="Free things, because why not." tint="bg-teal" intro="Pick your freebie, pop in your email and it will be in your inbox shortly. You'll also hear about new books and stories now and then." />
      <section className="pb-20">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col overflow-hidden rounded-[2.2rem] bg-sky">
              <div className="relative aspect-[1200/700]"><Image src="/images/free-mazes.webp" alt="52 Alphabet Mazes printable pages" fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover" /></div>
              <div className="flex flex-1 flex-col p-7 sm:p-9">
                <p className="eyebrow flex items-center gap-2 text-teal-ink"><Baby className="h-4 w-4" /> For children</p>
                <h2 className="mt-3 text-4xl font-semibold">52 Alphabet Mazes</h2>
                <p className="mt-3 text-lg text-ink-soft">A free printable pack with a maze for every capital and lower case letter. Great for little hands, pencils and rainy days.</p>
                <div className="mt-auto pt-8"><NewsletterForm list="kids" cta="Send me the mazes" /></div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex h-full flex-col overflow-hidden rounded-[2.2rem] bg-plum text-paper">
              <div className="relative flex aspect-[1200/700] items-center justify-center gap-6 overflow-hidden bg-plum-2 p-6">
                <div className="relative h-full w-[34%] rotate-[-4deg] overflow-hidden rounded-lg shadow-2xl"><Image src="/images/free-coffee-break.webp" alt="7 Stories for Your Coffee Break cover" fill sizes="220px" className="object-cover" /></div>
                <div className="relative h-full w-[34%] rotate-[4deg] overflow-hidden rounded-lg shadow-2xl"><Image src="/images/free-poster-corner.webp" alt="The Poster on the Corner cover" fill sizes="220px" className="object-cover" /></div>
              </div>
              <div className="flex flex-1 flex-col p-7 sm:p-9">
                <p className="eyebrow flex items-center gap-2 text-blush"><Coffee className="h-4 w-4" /> For grown ups</p>
                <h2 className="mt-3 text-4xl font-semibold">Free stories</h2>
                <p className="mt-3 text-lg text-paper/80">7 Stories for Your Coffee Break, plus The Poster on the Corner, an interactive Branching Tales story where you decide what happens.</p>
                <div className="mt-auto pt-8"><NewsletterForm list="grownups" tone="dark" cta="Send me the stories" /></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
