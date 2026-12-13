import type { Metadata } from "next";
import { Suspense } from "react";
import { SuccessView } from "@/components/shop/SuccessView";

export const metadata: Metadata = { title: "Thank you", robots: { index: false } };

export default function SuccessPage() {
  return (
    <section className="container-x">
      <Suspense fallback={<div className="h-[60vh]" />}><SuccessView /></Suspense>
    </section>
  );
}
