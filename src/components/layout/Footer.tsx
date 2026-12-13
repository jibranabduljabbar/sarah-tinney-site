import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin } from "lucide-react";
import { site } from "@/data/site";
import { SocialRow } from "@/components/ui/Social";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { nav } from "@/data/nav";

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-teal-ink text-paper">
      <svg className="absolute -top-px left-0 w-full text-paper" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden>
        <path d="M0 0h1440v22c-120 26-240 34-360 18S840 0 720 8 480 52 360 50 120 18 0 30Z" fill="currentColor" />
      </svg>
      <div className="container-x relative grid gap-14 pb-10 pt-28 lg:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="font-script text-6xl text-teal">Stay in the story</p>
          <p className="mt-3 max-w-md text-paper/80">New books, free printables for little ones and a short story now and then for the grown ups. Straight from Far North Queensland to your inbox.</p>
          <div className="mt-6 max-w-lg"><NewsletterForm tone="dark" /></div>
        </div>
        <div className="grid grid-cols-2 gap-8 lg:col-span-2 lg:grid-cols-3">
          <div>
            <p className="eyebrow text-teal">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {nav.map((n) => (
                <li key={n.href}><Link className="text-paper/85 transition hover:text-sun" href={n.href}>{n.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-teal">Jack&apos;s books</p>
            <ul className="mt-4 space-y-2.5">
              <li><Link className="text-paper/85 hover:text-sun" href="/books/jacks-noisy-day">Jack&apos;s Noisy Day</Link></li>
              <li><Link className="text-paper/85 hover:text-sun" href="/books/jacks-train-day">Jack&apos;s Train Day</Link></li>
              <li><Link className="text-paper/85 hover:text-sun" href="/books/jacks-animal-day">Jack&apos;s Animal Day</Link></li>
              <li><Link className="text-paper/85 hover:text-sun" href="/books/everyday-magic">Everyday Magic</Link></li>
              <li><Link className="text-paper/85 hover:text-sun" href="/refunds">Refunds and returns</Link></li>
            </ul>
          </div>
          <div className="col-span-2 lg:col-span-1">
            <p className="eyebrow text-teal">Say hello</p>
            <a href={`mailto:${site.email}`} className="mt-4 flex items-center gap-2 text-paper/85 hover:text-sun"><Mail className="h-4 w-4 shrink-0" />{site.email}</a>
            <p className="mt-3 flex gap-2 text-paper/85"><MapPin className="mt-1 h-4 w-4 shrink-0" /><span>{site.postal.join(", ")}</span></p>
            <SocialRow className="mt-5" item="bg-paper/10 text-paper hover:bg-sun hover:text-ink" />
          </div>
        </div>
      </div>
      <div className="container-x relative flex flex-col items-center justify-between gap-4 border-t border-paper/15 py-6 text-sm text-paper/60 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="rounded-lg bg-white px-2 py-1"><Image src="/images/logo-original.png" alt="Sarah Tinney logo" width={120} height={31} /></span>
          <span>Sarah Tinney, Author. All rights reserved.</span>
        </div>
        <span>Jack&apos;s illustrations by Ricky Audi. Stories written in Far North Queensland.</span>
      </div>
    </footer>
  );
}
