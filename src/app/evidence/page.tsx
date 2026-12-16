import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FolderOpen, Link2, CheckSquare, FileText } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusPill } from "@/components/ui/StatusPill";
import { FadeIn, StaggerGrid, StaggerItem, InteractiveCard } from "@/components/ui/MotionPrimitives";
import { EvidenceWorkspaceDemo } from "@/components/site/LegalWorkspaceDemos";

export const metadata: Metadata = {
  title: "Evidence management",
  description:
    "Organise annexures, exhibits, affidavits and record material by matter with clear source links.",
};

const capabilities = [
  {
    icon: FolderOpen,
    title: "Structured evidence register",
    desc: "Index annexures, orders, affidavits and correspondence with page ranges and filing dates.",
  },
  {
    icon: Link2,
    title: "Linked to issues & chronology",
    desc: "Attach every exhibit directly to the legal issue, timeline event, or hearing note it supports.",
  },
  {
    icon: FileText,
    title: "Page-level record references",
    desc: "Jump from an argument outline back to the exact annexure and page number without searching folders.",
  },
  {
    icon: CheckSquare,
    title: "Matter-scoped & reviewable",
    desc: "Keep sensitive case material organised inside the matter it belongs to, ready for chamber review.",
  },
];

export default function EvidencePage() {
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
              Every exhibit, <span className="italic text-accent">in its place.</span>
            </h1>
            <p className="text-lg leading-8 text-muted max-w-2xl mb-9">
              Organise annexures, orders, correspondence and affidavits in a structured register linked directly to your matter chronology and arguments.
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
              eyebrow="Interactive register"
              title="Inspect and add sample exhibits."
              description="Filter by document type, click any exhibit to view its chamber note and linked issue, or add a sample annexure below."
            />
          </div>
          <EvidenceWorkspaceDemo />
        </FadeIn>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {capabilities.map((c) => (
              <StaggerItem key={c.title}>
                <InteractiveCard className="paper-card p-6 h-full hover:border-accent/45 transition-colors group">
                  <div className="w-10 h-10 rounded-[10px] border border-line bg-bg-soft flex items-center justify-center text-accent group-hover:scale-110 transition-transform mb-4">
                    <c.icon size={18} strokeWidth={1.6} />
                  </div>
                  <h2 className="font-semibold text-base text-fg group-hover:text-accent transition-colors mb-2">{c.title}</h2>
                  <p className="text-sm leading-6 text-muted">{c.desc}</p>
                </InteractiveCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}
