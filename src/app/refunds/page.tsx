import type { Metadata } from "next";
import data from "@/data/refunds.json";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = { title: "Refunds and returns" };

export default function RefundsPage() {
  const blocks = data as [string, string][];
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = (k: number) => { if (list.length) { out.push(<ul key={`l${k}`}>{list.map((l) => <li key={l}>{l}</li>)}</ul>); list = []; } };
  blocks.forEach(([t, s], k) => {
    if (t === "li") { list.push(s); return; }
    flush(k);
    out.push(t === "h" ? <h2 key={k}>{s}</h2> : <p key={k}>{s}</p>);
  });
  flush(blocks.length);
  return (
    <>
      <PageHero eyebrow="The fine print" title="Refunds and returns" />
      <section className="pb-20"><div className="container-x max-w-3xl"><div className="prose-story rounded-[2rem] bg-white p-8 ring-1 ring-ink/5 sm:p-12">{out}</div></div></section>
    </>
  );
}
