import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-display text-[clamp(6rem,20vw,14rem)] font-semibold leading-none text-teal">Oops!</p>
      <h1 className="mt-4 text-4xl font-semibold">This page has wandered off into the bush.</h1>
      <p className="mt-3 max-w-md text-lg text-ink-soft">Jack and Quoll are looking for it. In the meantime, try one of these.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href="/" className="btn btn-primary">Home</Link>
        <Link href="/books" className="btn btn-ghost">Books</Link>
        <Link href="/shop" className="btn btn-ghost">Shop</Link>
      </div>
    </section>
  );
}
