import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, Scale, Calendar, FolderOpen, GitBranch, ListChecks, PenLine, Upload, Search, BookOpen, Gavel, Shield, Clock, Users } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusPill } from "@/components/ui/StatusPill";
import { LegalDashboardDemo } from "@/components/home/HomeInteractive";

export const metadata: Metadata = {
  title: "For Lawyers",
  description: "Agrasandhani Legal — an Indian legal workspace for matters, hearings, research, evidence and arguments. From the first document to the final argument.",
};

const modules = [
  { icon: FileText, name: "Document workspace", status: "Planned" as const, use: "Read petitions, orders and annexures in one place.", demo: "Tabbed reading with notes beside the record.", href: "/pdf-workspace" },
  { icon: Scale, name: "Case management", status: "Planned" as const, use: "Track matters, next steps and responsibilities.", demo: "A chamber dashboard with active matters and filters.", href: "/case-management" },
  { icon: Calendar, name: "Court tracking", status: "Planned" as const, use: "Follow hearing dates and upcoming work.", demo: "A schedule view with clear source/coverage labels.", href: "/court-tracking" },
  { icon: Search, name: "Legal research", status: "Planned" as const, use: "Keep research close to the issue it supports.", demo: "Workspace search across notes, documents and linked references.", href: "/legal-research" },
  { icon: FolderOpen, name: "Evidence management", status: "Planned" as const, use: "Organise annexures and exhibits by matter.", demo: "An evidence register with source references.", href: "/evidence" },
  { icon: GitBranch, name: "Argument builder", status: "Planned" as const, use: "Turn facts and record references into a structured argument.", demo: "Issue → facts → record → relief outline.", href: "/arguments" },
  { icon: Clock, name: "Case chronology", status: "Planned" as const, use: "Build a timeline of events you can verify.", demo: "A dated sequence linked to source documents.", href: "/case-management" },
  { icon: ListChecks, name: "Cross-examination", status: "Planned" as const, use: "Prepare questions with purpose and record references.", demo: "Question sheets tied to exhibits and contradictions.", href: "/cross-examination" },
  { icon: PenLine, name: "Legal drafting studio", status: "Planned" as const, use: "Draft submissions with the matter record nearby.", demo: "An editor beside documents, notes and chronology.", href: "/arguments" },
];

const workflow = [
  { icon: Upload, title: "Import the record", desc: "Bring in petitions, orders, annexures and notes for the matter." },
  { icon: BookOpen, title: "Review and annotate", desc: "Read closely, highlight passages and capture observations with context." },
  { icon: GitBranch, title: "Connect facts and issues", desc: "Link evidence, dates and notes to the issues they support." },
  { icon: Gavel, title: "Build the argument", desc: "Shape chronology, questions and submissions from the same record." },
  { icon: PenLine, title: "Draft and export", desc: "Prepare a draft, review it carefully, then export or share when ready." },
];

export default function LawyersPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-20 md:pt-32 pb-16 border-b border-white/10 bg-[#09090b] relative overflow-hidden">
        <div className="container-shell">
          <div className="max-w-4xl">
            <p className="eyebrow mb-5">Agrasandhani Legal · for Indian legal professionals</p>
            <h1 className="display text-4xl sm:text-5xl md:text-7xl leading-[0.98] tracking-[-0.035em] text-[#f5f5f7] mb-7 text-balance">
              Your entire legal chamber. <span className="italic text-accent">Digitally connected.</span>
            </h1>
            <p className="text-lg md:text-[20px] leading-8 text-[#a1a1aa] max-w-2xl mb-10">
              Manage matters, read records, track hearings and build arguments in a workspace designed for Indian legal work. From the first document to the final argument.
            </p>
            <div className="flex flex-wrap gap-4 mb-6">
              <Link href="/signup?profession=lawyer" className="btn-primary">Get started free <ArrowRight size={16} /></Link>
              <Link href="/contact" className="btn-secondary">Talk to us</Link>
            </div>
            <p className="text-sm text-muted">Demo content on this page uses sample matters and figures. Not live court information.</p>
          </div>
        </div>
      </section>

      {/* Dashboard */}
      <section className="section-pad border-b border-white/10">
        <div className="container-shell">
          <div className="mb-12 grid lg:grid-cols-2 gap-8 items-end">
            <SectionHeading
              eyebrow="Chamber view"
              title="A clear view of every matter."
              description="See active matters, upcoming hearings, drafts and follow-ups in one place. Built to support the daily rhythm of a chamber."
            />
            <p className="text-sm text-muted leading-7 lg:max-w-md lg:justify-self-end">
              All names, dates and numbers below are demonstration data. Live court integrations and coverage will be labelled clearly where available.
            </p>
          </div>
          <LegalDashboardDemo />
        </div>
      </section>

      {/* Workflow */}
      <section className="section-pad border-b border-white/10 bg-[#0f0f13]">
        <div className="container-shell">
          <SectionHeading
            eyebrow="How it fits your work"
            title="From record to argument, without losing context."
            description="Agrasandhani Legal is designed to follow the way a matter actually moves."
            align="center"
          />
          <div className="mt-14 grid md:grid-cols-3 lg:grid-cols-5 gap-5">
            {workflow.map((s, i) => (
              <div key={s.title} className="relative">
                <div className="paper-card rounded-[12px] p-6 h-full">
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-[12px] border border-white/10 bg-[#111114] flex items-center justify-center text-[#a1a1aa]"><s.icon size={18} /></div>
                    <span className="text-xs font-mono text-accent">0{i + 1}</span>
                  </div>
                  <h3 className="font-semibold mb-2">{s.title}</h3>
                  <p className="text-sm leading-7 text-muted">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="section-pad border-b border-white/10">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Legal modules"
            title="Every part of the matter, connected."
            description="Each module is designed to work on its own, and better together. Status labels show what is available now versus planned."
          />
          <div className="mt-14 grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {modules.map((m) => (
              <Link key={m.name} href={m.href} className="paper-card rounded-[12px] p-6 flex flex-col hover:border-line-strong hover:-translate-y-0.5 transition-all group">
                <div className="flex items-start justify-between gap-3 mb-5">
                  <div className="w-10 h-10 rounded-[12px] border border-white/10 bg-[#111114] flex items-center justify-center text-[#a1a1aa] group-hover:text-accent group-hover:border-accent/40 transition-colors"><m.icon size={18} /></div>
                  <StatusPill status={m.status} />
                </div>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-accent transition-colors">{m.name}</h3>
                <p className="text-sm leading-7 text-[#d4d4d8] mb-4">{m.use}</p>
                <p className="text-sm leading-7 text-muted mt-auto pt-4 border-t border-white/10"><span className="font-medium text-[#a1a1aa]">In the product: </span>{m.demo}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed sections */}
      <section className="section-pad border-b border-white/10 bg-[#111114]">
        <div className="container-shell space-y-20">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <SectionHeading eyebrow="Legal research" title="Research beside the record." description="Search across your workspace and keep references attached to the issue they support. When external legal sources are connected, they will be shown with clear availability and coverage labels." />
            <div className="paper-card rounded-[12px] p-6">
              <p className="eyebrow mb-4">How it helps</p>
              <ul className="space-y-3 text-sm leading-7 text-[#d4d4d8]">
                {["Find notes and passages inside a matter.", "Keep a research trail linked to an argument.", "Use AI summaries only with source visibility and review.", "External databases and citation tools marked as confirmed or planned."].map(x => <li key={x} className="flex gap-3"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />{x}</li>)}
              </ul>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <SectionHeading eyebrow="Court tracking" title="Hearings, visible and in context." description="Court tracking is being designed to bring upcoming dates into the matter view. Because court information varies by source, Agrasandhani will show coverage and freshness transparently." />
            <div className="paper-card rounded-[12px] p-6">
              <div className="flex items-center gap-3 mb-4"><StatusPill status="Planned" /><span className="text-sm text-muted">No live court data shown.</span></div>
              <p className="text-sm leading-7 text-muted">When available, tracking features will indicate the source, last update and supported courts. Users should verify critical dates against official records.</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <SectionHeading eyebrow="Evidence & chronology" title="A record you can follow." description="Organise annexures, build a timeline and keep every event tied to its source. Useful for preparation, drafting and courtroom clarity." />
            <div className="paper-card rounded-[12px] p-6">
              <div className="space-y-3">
                {["Evidence register with annexure references.", "Chronology built from documents and notes.", "Links from event to source to argument.", "Review before relying on any generated timeline."].map(x => (
                  <div key={x} className="flex gap-3 text-sm leading-7 text-[#d4d4d8]"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />{x}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Confidentiality */}
      <section className="section-pad border-b border-white/10">
        <div className="container-shell">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <SectionHeading
              eyebrow="Confidentiality"
              title="Legal work demands care."
              description="Agrasandhani Legal is being designed for sensitive professional material. We aim to be clear about data handling, access and security — and to publish concrete details only when they are confirmed."
            />
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: Shield, title: "Confidential workspace", desc: "Designed to keep matter material private and controlled." },
                { icon: Users, title: "Chamber access", desc: "Team access and permissions planned for chambers and firms." },
                { icon: FileText, title: "Professional responsibility", desc: "AI outputs and tracked data are aids, not substitutes for review." },
                { icon: Scale, title: "Transparent limits", desc: "Coverage, integrations and certifications stated only when confirmed." },
              ].map((c) => (
                <div key={c.title} className="p-5 border border-white/10 rounded-[12px] bg-[#111114]">
                  <c.icon size={18} className="text-[#a1a1aa] mb-3" />
                  <p className="font-medium mb-1">{c.title}</p>
                  <p className="text-sm leading-7 text-muted">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad">
        <div className="container-shell">
          <div className="max-w-3xl mx-auto text-center">
            <p className="eyebrow mb-5">Agrasandhani Legal</p>
            <h2 className="display text-4xl md:text-6xl leading-[1.05] tracking-[-0.03em] mb-6">Build your next argument on firmer ground.</h2>
            <p className="text-lg leading-8 text-muted mb-10">Start with a workspace for your matters, documents and notes. Grow into the full legal workflow as features become available.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/signup?profession=lawyer" className="btn-primary">Get started free <ArrowRight size={16} /></Link>
              <Link href="/pricing" className="btn-secondary">See pricing</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
