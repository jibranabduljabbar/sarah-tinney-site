import type { Metadata } from "next";
import { Mail, MapPin, School } from "lucide-react";
import { site } from "@/data/site";
import { PageHero } from "@/components/ui/PageHero";
import { ContactForm } from "@/components/ui/ContactForm";
import { SocialRow } from "@/components/ui/Social";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with Sarah Tinney." };

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's have a chat." tint="bg-butter" intro="Questions about an order, a school or library visit, a review copy, or you just want to tell Jack which noise is your favourite? Send a message." />
      <section className="pb-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <ContactForm />
          <aside className="space-y-4">
            <a href={`mailto:${site.email}`} className="card-lift flex items-start gap-4 rounded-[1.75rem] bg-sky p-6">
              <Mail className="mt-1 h-6 w-6 shrink-0 text-teal-ink" />
              <span><span className="block font-bold">Email</span><span className="break-all text-ink-soft">{site.email}</span></span>
            </a>
            <div className="flex items-start gap-4 rounded-[1.75rem] bg-[#eef3d6] p-6">
              <MapPin className="mt-1 h-6 w-6 shrink-0 text-leaf-deep" />
              <span><span className="block font-bold">Post</span><span className="text-ink-soft">{site.postal.map((l) => <span key={l} className="block">{l}</span>)}</span></span>
            </div>
            <div className="flex items-start gap-4 rounded-[1.75rem] bg-blush p-6">
              <School className="mt-1 h-6 w-6 shrink-0 text-[#7a2f52]" />
              <span><span className="block font-bold">Schools, libraries and bookshops</span><span className="text-ink-soft">Use the form or email with the details and Sarah will get back to you.</span></span>
            </div>
            <div className="rounded-[1.75rem] bg-white p-6 ring-1 ring-ink/5">
              <p className="font-bold">Follow along</p>
              <SocialRow className="mt-3" item="bg-paper text-ink hover:bg-teal hover:text-white" />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
