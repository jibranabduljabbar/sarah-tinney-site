import Link from "next/link";

/** Her logo: teal signature with the open book, redrawn so it stays crisp at every size. */
export function BookMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 40" className={className} aria-hidden fill="none">
      <path d="M4 30 L30 34 L31 10 L7 6 Z" fill="white" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M31 10 L58 4 L60 28 L30 34" fill="white" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M4 30 L4 33 L30 37 L60 31 L60 28" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      <path d="M11 12 L26 14.5 M11 17 L26 19.5 M11 22 L22 23.8 M36 13 L53 9.5 M36 18 L53 14.5 M36 23 L48 20.6" stroke="currentColor" strokeOpacity=".28" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className = "", tone = "teal" }: { className?: string; tone?: "teal" | "light" }) {
  return (
    <Link href="/" className={`group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap sm:gap-2 ${className}`} aria-label="Sarah Tinney, home">
      <span
        className={`font-script text-[1.95rem] leading-none sm:text-[2.8rem] ${tone === "teal" ? "text-teal" : "text-paper"} transition-transform duration-500 group-hover:-rotate-2`}
        style={{ textShadow: tone === "teal" ? "0 1px 0 rgba(14,124,123,.25)" : undefined }}
      >
        Sarah Tinney
      </span>
      <BookMark className={`h-6 w-9 sm:h-8 sm:w-12 transition-transform duration-500 group-hover:rotate-6 group-hover:-translate-y-0.5 ${tone === "teal" ? "text-ink" : "text-paper"}`} />
    </Link>
  );
}
