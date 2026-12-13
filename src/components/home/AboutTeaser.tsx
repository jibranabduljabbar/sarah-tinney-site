"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Music, Pill, TrainFront, PawPrint } from "lucide-react";

const facts = [
  { icon: Pill, text: "Hospital pharmacist by day", c: "bg-sky", r: -4 },
  { icon: Music, text: "Sings and plays flute in the pirate band Whiskey Boat", c: "bg-butter", r: 3 },
  { icon: TrainFront, text: "Volunteers at the local historic railway", c: "bg-[#eef3d6]", r: -2 },
  { icon: PawPrint, text: "One cat, two dogs and the occasional platypus", c: "bg-blush", r: 4 },
];

export function AboutTeaser() {
  return (
    <section className="relative overflow-hidden bg-paper-2 py-24 sm:py-32">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2">
        <div className="relative mx-auto w-full max-w-[30rem]">
          <motion.div
            initial={{ rotate: -14, y: 60, opacity: 0 }}
            whileInView={{ rotate: -4, y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 80, damping: 14 }}
            whileHover={{ rotate: 0, scale: 1.02 }}
            className="relative bg-white p-4 pb-20 shadow-[0_40px_80px_-40px_rgba(23,35,59,.55)]"
          >
            <div className="relative aspect-[1330/1220] overflow-hidden">
              <Image src="/images/sarah-and-jack.webp" alt="Sarah holding Jack on a beach in Far North Queensland" fill sizes="(min-width:1024px) 480px, 90vw" className="object-cover" />
            </div>
            <p className="absolute bottom-6 left-0 right-0 text-center font-hand text-3xl text-ink">Me and the real Jack</p>
            <span className="absolute -top-4 left-1/2 h-8 w-28 -translate-x-1/2 rotate-2 bg-teal/40 backdrop-blur-sm" aria-hidden />
          </motion.div>
        </div>
        <div>
          <p className="eyebrow text-teal-deep">Hi, I&apos;m Sarah</p>
          <h2 className="mt-4 text-[clamp(2.3rem,5vw,4rem)] font-semibold">Author, pharmacist, musician and all round overachiever.</h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">
            I live in Far North Queensland with my husband Tyson, our son Jack, our cat Gargamel and our dogs Molly and Dipper. I found my love of writing after Jack was born, and I hope my stories help young readers learn through play and imagination.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {facts.map((f, k) => (
              <motion.li
                key={f.text}
                initial={{ opacity: 0, scale: 0.6, rotate: 0 }}
                whileInView={{ opacity: 1, scale: 1, rotate: f.r }}
                whileHover={{ rotate: 0, y: -4 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 260, damping: 16, delay: k * 0.08 }}
                className={`flex items-start gap-3 rounded-2xl p-4 font-semibold ${f.c}`}
              >
                <f.icon className="mt-0.5 h-5 w-5 shrink-0 text-ink" />
                {f.text}
              </motion.li>
            ))}
          </ul>
          <Link href="/about" className="btn btn-primary mt-10">Read my story <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}
