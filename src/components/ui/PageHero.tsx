import { WordsUp, Reveal } from "./Reveal";

export function PageHero({ eyebrow, title, intro, tint = "bg-sky", children }: { eyebrow: string; title: string; intro?: string; tint?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden pb-16 pt-10 sm:pb-20 sm:pt-16">
      <div className={`pointer-events-none absolute -right-32 -top-48 h-[36rem] w-[36rem] rounded-full ${tint} opacity-70 blur-3xl`} aria-hidden />
      <div className="paper-grain pointer-events-none absolute inset-0 opacity-50" aria-hidden />
      <div className="container-x relative">
        <Reveal><p className="eyebrow text-teal-deep">{eyebrow}</p></Reveal>
        <WordsUp as="h1" text={title} className="mt-4 max-w-4xl text-[clamp(2.8rem,7.4vw,6rem)] font-semibold" />
        {intro && (
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">{intro}</p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
