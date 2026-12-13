import type { Metadata } from "next";
import { CheckoutView } from "@/components/shop/CheckoutView";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <section className="py-10 sm:py-16">
      <div className="container-x"><CheckoutView /></div>
    </section>
  );
}
