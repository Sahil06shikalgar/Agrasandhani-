import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Shield, Lock, Eye, Users, FileCheck, Server, AlertCircle } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Security & confidentiality",
  description: "How Agrasandhani approaches privacy, confidentiality and trust for professional work. Clear commitments, with specifics published when confirmed.",
};

const principles = [
  { icon: Shield, title: "Confidential by design", desc: "Agrasandhani is being built for work that may include sensitive legal, academic, medical or personal material. Confidentiality is a design requirement, not an afterthought." },
  { icon: Lock, title: "Access control", desc: "Workspaces should be accessible only to the people you authorise. Team and chamber permissions are planned to support role-appropriate access." },
  { icon: Eye, title: "Clarity over claims", desc: "We do not claim certifications or compliance standards before they are earned and verified. Concrete security details will be published when confirmed." },
  { icon: Users, title: "Professional responsibility", desc: "AI features are assistive. Users remain responsible for reviewing outputs, verifying sources and making professional decisions." },
  { icon: FileCheck, title: "Your content, your work", desc: "Your documents, notes and workspace structures are your work product. Data handling and ownership terms will be stated plainly in product terms." },
  { icon: Server, title: "Operational transparency", desc: "Availability, incidents and platform status should be visible. A status page is provided as a placeholder for future operational reporting." },
];

export default function SecurityPage() {
  return (
    <>
      <section className="pt-20 md:pt-32 pb-16 border-b border-white/10 bg-[#09090b] relative overflow-hidden">
        <div className="container-shell">
          <div className="max-w-4xl">
            <p className="eyebrow mb-5">Security & confidentiality</p>
            <h1 className="display text-5xl md:text-7xl leading-[0.98] tracking-[-0.04em] text-white mb-7 font-bold">Built for work that must be trusted.</h1>
            <p className="text-lg md:text-[20px] leading-8 text-[#a1a1aa] max-w-2xl mb-8">
              Professional work carries responsibility. Agrasandhani is being designed to respect that responsibility with careful handling of data, clear access controls and honest communication about what is in place.
            </p>
            <div className="p-4 border border-[#8b7cf6]/30 bg-[#1a1822] rounded-[12px] max-w-2xl flex gap-3">
              <AlertCircle size={18} className="text-[#c4b8ff] shrink-0 mt-0.5" />
              <p className="text-sm leading-7 text-[#c4b8ff]">
                This page describes our security approach and commitments. Specific certifications, hosting locations, encryption details and compliance attestations will be published only when confirmed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad border-b border-white/10">
        <div className="container-shell">
          <SectionHeading eyebrow="Principles" title="Trust is built through clarity." description="The right security posture for a professional workspace starts with restraint: protect what matters, control access, and be honest about what is and isn’t in place." />
          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {principles.map((p) => (
              <div key={p.title} className="paper-card rounded-[12px] p-7">
                <p.icon size={20} className="text-[#a1a1aa] mb-5" />
                <h2 className="font-semibold text-lg mb-2">{p.title}</h2>
                <p className="text-sm leading-7 text-muted">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-b border-white/10 bg-[#0f0f13]">
        <div className="container-shell">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <SectionHeading eyebrow="For legal professionals" title="Confidentiality is part of the work." description="Legal matters often involve privileged and sensitive information. Agrasandhani Legal is being designed with that reality in mind — from individual practice to chamber teams." />
            <div className="space-y-4">
              {[
                { title: "Matter-level organisation", desc: "Keep case material contained within the right matter and workspace." },
                { title: "Review before reliance", desc: "Court tracking, AI summaries and generated drafts are assistive tools. Professionals remain responsible for verification." },
                { title: "No fabricated coverage claims", desc: "Supported courts, data sources and integrations will be listed only where confirmed." },
                { title: "Team controls (planned)", desc: "Chamber access, roles and shared workspaces are planned with professional confidentiality in mind." },
              ].map((item) => (
                <div key={item.title} className="p-5 border border-white/10 rounded-[12px] bg-[#141418]">
                  <p className="font-medium mb-1">{item.title}</p>
                  <p className="text-sm leading-7 text-muted">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad border-b border-white/10">
        <div className="container-shell">
          <div className="max-w-3xl">
            <SectionHeading eyebrow="Questions about security" title="We’ll answer plainly." description="If you represent a chamber, firm or institution and need to review Agrasandhani’s security posture, contact us. We will share confirmed details and be clear about what is still in progress." />
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="btn-primary">Contact us <ArrowRight size={16} /></Link>
              <Link href="/status" className="btn-secondary">View status page</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
