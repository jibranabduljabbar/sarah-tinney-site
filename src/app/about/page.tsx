import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Music, Pill, TrainFront, PawPrint, Footprints, PenLine } from "lucide-react";
import { site } from "@/data/site";
import { Reveal, WordsUp } from "@/components/ui/Reveal";

export const metadata: Metadata = { title: "About Sarah", description: "Author, hospital pharmacist and musician living in Far North Queensland." };

const chapters = [
  {
    icon: PenLine, tint: "bg-sky", title: "How the writing started",
    text: "I discovered my passion for writing after Jack was born. For his first birthday, I wanted to make him a fun alphabet book based on sounds. The idea sparked on a walk with Jack in his pram, and by the end of the walk I had most of the letters figured out. That book became Jack's Noisy Day, and it was just the beginning.",
  },
  {
    icon: Pill, tint: "bg-[#eef3d6]", title: "Pharmacy",
    text: "By day I'm a hospital pharmacist, a career I love. I'm passionate about working alongside other healthcare professionals and helping patients understand their medicines.",
  },
  {
    icon: Music, tint: "bg-butter", title: "Music and railways",
    text: "When I'm not writing or working, I volunteer with our local historic railway and folk festival, and I'm a musician in the pirate band Whiskey Boat, where I sing and play the flute (and, of course, love dressing up!).",
  },
  {
    icon: Footprints, tint: "bg-blush", title: "Life with Jack",
    text: "Jack keeps me on my toes. We spend most days exploring our local community, whether it's visiting parks, going to events or simply enjoying the beauty of where we live.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-10 sm:pt-16">
        <div className="pointer-events-none absolute -right-40 top-0 h-[40rem] w-[40rem] rounded-full bg-sky/70 blur-3xl" aria-hidden />
        <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Reveal><p className="eyebrow text-teal-deep">About</p></Reveal>
            <WordsUp as="h1" text="Hi, I'm Sarah!" className="mt-4 text-[clamp(3.2rem,9vw,7rem)] font-semibold" />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-xl text-xl leading-relaxed text-ink-soft">
                I&apos;m an author, pharmacist, musician and all round overachiever living in Far North Queensland, Australia, with my husband Tyson, our son Jack, our cat Gargamel and our dogs Molly and Dipper. Our property even has its own dam, where we regularly spot wild birds and the occasional platypus!
              </p>
            </Reveal>
            <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-3">
              {[{ i: PawPrint, t: "1 cat, 2 dogs" }, { i: TrainFront, t: "Railway volunteer" }, { i: Music, t: "Pirate band flautist" }].map((x) => (
                <span key={x.t} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-semibold ring-1 ring-ink/5"><x.i className="h-4 w-4 text-teal-deep" /> {x.t}</span>
              ))}
            </Reveal>
          </div>
          <Reveal scale>
            <div className="relative mx-auto max-w-md rotate-2 bg-white p-4 pb-16 shadow-[0_40px_80px_-40px_rgba(23,35,59,.55)]">
              <div className="relative aspect-[1330/1220] overflow-hidden"><Image src="/images/sarah-and-jack.webp" alt="Sarah holding Jack on the beach" fill priority sizes="(min-width:1024px) 440px, 90vw" className="object-cover" /></div>
              <p className="absolute bottom-4 left-0 right-0 text-center font-hand text-3xl">Sarah and Jack</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {chapters.map((c, k) => (
            <Reveal key={c.title} delay={(k % 2) * 0.1}>
              <div className={`card-lift h-full rounded-[2rem] p-8 sm:p-10 ${c.tint}`}>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white"><c.icon className="h-6 w-6 text-ink" /></span>
                <h2 className="mt-5 text-3xl font-semibold sm:text-4xl">{c.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-ink/80">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative my-10 overflow-hidden">
        <div className="relative h-[60vh] min-h-[22rem]">
          <Image src="/images/tablelands.webp" alt="Rolling green hills under a big blue sky in Far North Queensland" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
          <div className="container-x absolute inset-x-0 bottom-10">
            <p className="max-w-3xl font-display text-[clamp(2rem,4.5vw,3.6rem)] font-semibold leading-tight text-paper">I&apos;m so excited to share my stories with you and inspire young readers to learn through play and imagination.</p>
            <p className="mt-3 font-hand text-3xl text-butter">Thanks for being here!</p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x">
          <h2 className="text-[clamp(2.2rem,4.5vw,3.6rem)] font-semibold">More from me</h2>
          <p className="mt-3 text-lg text-ink-soft">Like what you see? Check out my other projects.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {site.elsewhere.map((e, k) => (
              <Reveal key={e.name} delay={k * 0.06}>
                <a href={e.href} target="_blank" rel="noopener" className="group card-lift flex h-full flex-col rounded-[1.75rem] bg-white p-6 ring-1 ring-ink/5">
                  <span className="eyebrow text-teal-deep">{e.where}</span>
                  <span className="mt-2 font-display text-2xl font-semibold">{e.name}</span>
                  <span className="mt-3 flex-1 text-ink-soft">{e.text}</span>
                  <span className="mt-5 inline-flex items-center gap-1 font-bold">Visit <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
                </a>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 text-center"><Link href="/contact" className="btn btn-primary">Say hello</Link></div>
        </div>
      </section>
    </>
  );
}
