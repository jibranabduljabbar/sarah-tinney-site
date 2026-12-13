"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export function TiltCover({ src, alt, ratio = "1971/2000", priority = false, sizes = "(min-width:1024px) 480px, 80vw" }: { src: string; alt: string; ratio?: string; priority?: boolean; sizes?: string }) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 180, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-14, 14]), { stiffness: 180, damping: 18 });
  const glare = useTransform(mx, (g) => `radial-gradient(circle at ${g * 100}% 30%, rgba(255,255,255,.65), transparent 55%)`);

  return (
    <div className="[perspective:1200px]">
      <motion.div
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width);
          my.set((e.clientY - r.top) / r.height);
        }}
        onPointerLeave={() => { mx.set(0.5); my.set(0.5); }}
        style={{ rotateX: rx, rotateY: ry, aspectRatio: ratio }}
        className="relative overflow-hidden rounded-r-2xl rounded-l-md shadow-[0_50px_80px_-35px_rgba(23,35,59,.6)] ring-1 ring-black/5 [transform-style:preserve-3d]"
      >
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
        <span className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/25 to-transparent" />
        <motion.span
          className="pointer-events-none absolute inset-0 mix-blend-soft-light"
          style={{ background: glare }}
        />
      </motion.div>
    </div>
  );
}
