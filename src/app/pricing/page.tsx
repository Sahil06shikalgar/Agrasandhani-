import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PricingTable, Faq } from "@/components/home/HomeInteractive";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Agrasandhani pricing plans for individuals, professionals, teams and organisations. Clear plans with placeholder pricing to be confirmed before launch.",
};

export default function PricingPage() {
  return (
    <>
      <section className="pt-20 md:pt-32 pb-16 border-b border-white/10 bg-[#09090b] relative overflow-hidden">
        <div className="container-shell">
          <div className="max-w-3xl">
            <p className="eyebrow mb-5">Pricing</p>
            <h1 className="display text-5xl md:text-7xl leading-[0.98] tracking-[-0.04em] text-white mb-7 font-bold">Simple plans. Clear value.</h1>
            <p className="text-lg md:text-[20px] leading-8 text-[#a1a1aa] max-w-2xl">
              Start with a personal workspace. Move to a professional or team plan when your work needs more. Final pricing, limits and taxes will be confirmed before launch.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad border-b border-white/10">
        <div className="container-shell">
          <PricingTable />
        </div>
      </section>

      <section className="section-pad border-b border-white/10 bg-[#0f0f13]">
        <div className="container-shell">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <SectionHeading eyebrow="For chambers & teams" title="A workspace for shared legal work." description="Team plans are designed for chambers and professional groups that need shared matters, templates and controlled access. We’ll confirm collaboration scope and pricing with you." />
            <div className="paper-card rounded-[12px] p-7">
              <p className="font-medium mb-4">Team plan includes</p>
              <ul className="space-y-3 text-sm leading-7 text-[#d4d4d8]">
                {["Shared workspace for matters and documents", "Role-appropriate access (planned)", "Team templates and workflows", "Onboarding and support", "Custom requirements for larger chambers"].map((t) => (
                  <li key={t} className="flex gap-3"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#8b7cf6] shrink-0" />{t}</li>
                ))}
              </ul>
              <div className="mt-8">
                <Link href="/contact" className="btn-secondary">Contact us <ArrowRight size={15} /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading eyebrow="Questions" title="Pricing, plainly." align="center" />
          <div className="mt-12"><Faq /></div>
        </div>
      </section>
    </>
  );
}
