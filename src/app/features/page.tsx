import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, PenLine, Network, Search, CalendarDays, Users, Brain, FileText, Highlighter, Link2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusPill } from "@/components/ui/StatusPill";
import { PaperDemo, DocumentWorkspaceDemo, KnowledgeGraphDemo, AiDemo } from "@/components/home/HomeInteractive";

export const metadata: Metadata = {
  title: "Features",
  description: "Explore Agrasandhani features: notebooks, PDF workspace, knowledge graph, AI assistant, research, organisation and collaboration.",
};

const pillars = [
  { icon: BookOpen, name: "Read", desc: "A calm reading environment for PDFs and documents, with space for highlights and margin thinking." },
  { icon: PenLine, name: "Write", desc: "Paper-like notebooks for notes, drafts and structured thinking." },
  { icon: Network, name: "Connect", desc: "Link notes, documents, facts and ideas so knowledge stays navigable." },
  { icon: Search, name: "Research", desc: "Keep sources and references beside the work they inform." },
  { icon: CalendarDays, name: "Organise", desc: "Structure matters, projects and tasks without losing context." },
  { icon: Users, name: "Collaborate", desc: "Share selected work with teams or chambers when needed.", status: "Planned" as const },
  { icon: Brain, name: "Remember", desc: "Return to past work through connected notes and searchable context." },
];

export default function FeaturesPage() {
  return (
    <>
      <section className="pt-20 md:pt-32 pb-16 border-b border-white/10 bg-[#09090b] relative overflow-hidden">
        <div className="container-shell">
          <div className="max-w-4xl">
            <p className="eyebrow mb-5">Product features</p>
            <h1 className="display text-5xl md:text-7xl leading-[0.98] tracking-[-0.04em] text-white mb-7 font-bold">A workspace built around how you think.</h1>
            <p className="text-lg md:text-[20px] leading-8 text-[#a1a1aa] max-w-2xl mb-10">
              Agrasandhani brings reading, writing, research and organisation into one connected environment. Every feature is meant to feel calm, useful and close to the work.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/signup" className="btn-primary">Get started free <ArrowRight size={16} /></Link>
              <Link href="/solutions/lawyers" className="btn-secondary">See legal workspace</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad border-b border-white/10">
        <div className="container-shell">
          <SectionHeading eyebrow="The seven pillars" title="Everything has a place." description="The product is organised around seven simple capabilities that work together." align="center" />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((p) => (
              <div key={p.name} className="paper-card rounded-[12px] p-6">
                <div className="flex items-start justify-between gap-3 mb-5">
                  <div className="w-10 h-10 rounded-[12px] border border-white/10 bg-[#111114] flex items-center justify-center text-[#d4d4d8]"><p.icon size={18} /></div>
                  {p.status ? <StatusPill status={p.status} /> : null}
                </div>
                <h3 className="font-semibold text-lg mb-2">{p.name}</h3>
                <p className="text-sm leading-7 text-muted">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-b border-white/10 bg-[#111114]">
        <div className="container-shell">
          <div className="mb-12">
            <SectionHeading eyebrow="Notebooks" title="A paper-like place to think." description="Write notes that feel natural. Adjust the page, capture ideas quickly, and keep them connected to the documents they came from." />
          </div>
          <PaperDemo />
        </div>
      </section>

      <section className="section-pad border-b border-white/10">
        <div className="container-shell">
          <div className="mb-12">
            <SectionHeading eyebrow="PDF workspace" title="Read with your thinking beside you." description="Open documents, move between sources and keep notes close at hand. Designed for deep reading, not tab chaos." />
          </div>
          <DocumentWorkspaceDemo />
          <div className="mt-8 grid md:grid-cols-3 gap-5">
            {[
              { icon: FileText, title: "Multi-document reading", desc: "Keep related documents together in one workspace." },
              { icon: Highlighter, title: "Highlights and notes", desc: "Mark what matters and attach your own thinking." },
              { icon: Link2, title: "Source-linked context", desc: "Connect a note or issue back to the original passage." },
            ].map((f) => (
              <div key={f.title} className="p-5 border border-white/10 rounded-[12px] bg-[#141418]">
                <f.icon size={18} className="text-[#a1a1aa] mb-3" />
                <p className="font-medium mb-1">{f.title}</p>
                <p className="text-sm leading-7 text-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-b border-white/10 bg-[#0f0f13]">
        <div className="container-shell">
          <div className="mb-12">
            <SectionHeading eyebrow="Knowledge graph" title="Follow meaning across your work." description="Connections turn scattered files into a navigable body of knowledge." />
          </div>
          <KnowledgeGraphDemo />
        </div>
      </section>

      <section className="section-pad border-b border-white/10">
        <div className="container-shell">
          <div className="mb-12">
            <SectionHeading eyebrow="AI assistant" title="Helpful answers, grounded in your sources." description="AI features are designed to assist with finding and summarising information from your workspace. Every answer should lead back to the source." />
          </div>
          <AiDemo />
          <div className="mt-6 p-4 border border-[#8b7cf6]/30 bg-[#1a1822] rounded-[12px] text-sm leading-7 text-[#c4b8ff] max-w-3xl">
            <span className="font-semibold">Important:</span> AI features may be planned, beta or limited by plan. Outputs are assistive and must be reviewed by a qualified professional before reliance.
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell text-center max-w-3xl mx-auto">
          <p className="eyebrow mb-5">Ready to explore?</p>
          <h2 className="display text-4xl md:text-5xl tracking-[-0.02em] mb-6">Start with a workspace that fits your work.</h2>
          <p className="text-lg leading-8 text-muted mb-10">Choose your profession, set up your workspace and begin with the tools you need.</p>
          <Link href="/signup" className="btn-primary">Get started free <ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}
