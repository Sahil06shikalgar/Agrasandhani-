import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Search, Link2, BookOpen, Shield } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusPill } from "@/components/ui/StatusPill";
import { FadeIn, StaggerGrid, StaggerItem, InteractiveCard } from "@/components/ui/MotionPrimitives";
import { LegalResearchDemo } from "@/components/site/LegalWorkspaceDemos";

export const metadata: Metadata = {
  title: "Legal research",
  description:
    "Research legal questions with your matter records, notes and citations close at hand.",
};

const principles = [
  {
    icon: Search,
    title: "Workspace-first search",
    desc: "Search across your own petitions, orders, annexures and chamber notes in one query.",
  },
  {
    icon: Link2,
    title: "Issue-linked research trail",
    desc: "Keep every finding and statutory check attached to the exact issue or argument it supports.",
  },
  {
    icon: BookOpen,
    title: "Transparent external sources",
    desc: "External legal databases and court integrations will be listed only where confirmed and available.",
  },
  {
    icon: Shield,
    title: "Supports professional judgment",
    desc: "AI-assisted research summaries always point back to the underlying record for independent verification.",
  },
];

export default function LegalResearchPage() {
  return (
    <>
      <section className="pt-20 md:pt-28 pb-16 border-b border-line">
        <div className="container-shell">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <p className="eyebrow !mb-0">Agrasandhani Legal</p>
              <StatusPill status="Planned" />
            </div>
            <h1 className="display text-4xl sm:text-5xl md:text-6xl leading-[1.03] tracking-[-0.03em] text-fg mb-6 text-balance">
              Research that stays <span className="italic text-accent">close to the matter.</span>
            </h1>
            <p className="text-lg leading-8 text-muted max-w-2xl mb-9">
              Find passages across your matter files, connect statutory notes to issues, and keep a verifiable trail from research to written submissions.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/signup?profession=lawyer" className="btn-primary">
                Get started free <ArrowRight size={16} />
              </Link>
              <Link href="/solutions/lawyers" className="btn-secondary">
                Explore legal workspace
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad border-b border-line bg-bg-elev">
        <FadeIn className="container-shell">
          <div className="mb-10">
            <SectionHeading
              eyebrow="Interactive search"
              title="Search matter records and notes together."
              description="Filter by legal issue, search keywords across sample notes and orders, and link relevant findings to your argument."
            />
          </div>
          <LegalResearchDemo />
        </FadeIn>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {principles.map((p) => (
              <StaggerItem key={p.title}>
                <InteractiveCard className="paper-card p-6 h-full hover:border-accent/45 transition-colors group">
                  <div className="w-10 h-10 rounded-[10px] border border-line bg-bg-soft flex items-center justify-center text-accent group-hover:scale-110 transition-transform mb-4">
                    <p.icon size={18} strokeWidth={1.6} />
                  </div>
                  <h2 className="font-semibold text-base text-fg group-hover:text-accent transition-colors mb-2">{p.title}</h2>
                  <p className="text-sm leading-6 text-muted">{p.desc}</p>
                </InteractiveCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}
