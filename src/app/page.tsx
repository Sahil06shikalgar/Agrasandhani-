import Link from "next/link";
import { ArrowRight, Play, Search, Users, FileStack, Shield, FolderOpen, CheckSquare, FilePlus2, Layers, Share2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusPill } from "@/components/ui/StatusPill";
import { HeroEntrance, FadeIn, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { HeroWorkspacePreview, ProfessionSelector, PaperDemo, DocumentWorkspaceDemo, KnowledgeGraphDemo, AiDemo, LegalDashboardDemo, PricingTable, Faq } from "@/components/home/HomeInteractive";
import { ReadIcon, WriteIcon, ConnectIcon, ResearchIcon, OrganiseIcon, CollaborateIcon, RememberIcon } from "@/components/ui/PillarIcons";

const pillars = [
  { icon: ReadIcon, name: "Read", desc: "Open PDFs and documents in a calm workspace built for deep reading and annotation.", href: "/pdf-workspace" },
  { icon: WriteIcon, name: "Write", desc: "Capture notes on a paper-like surface that respects how you think.", href: "/notebooks" },
  { icon: ConnectIcon, name: "Connect", desc: "Link ideas, passages, matters and notes into a knowledge graph you can follow.", href: "/knowledge-graph" },
  { icon: ResearchIcon, name: "Research", desc: "Bring sources, references and findings together beside your own work.", href: "/features" },
  { icon: OrganiseIcon, name: "Organise", desc: "Keep matters, projects and deadlines structured without losing context.", href: "/solutions/lawyers" },
  { icon: CollaborateIcon, name: "Collaborate", desc: "Share work with a chamber or team when collaboration is needed.", status: "Planned" as const, href: "/features" },
  { icon: RememberIcon, name: "Remember", desc: "Return to what you learned with a workspace that keeps the trail intact.", href: "/knowledge-graph" },
];

export default function Home() {
  return (
    <>
      {/* 3. Hero */}
      <section className="pt-16 md:pt-24 pb-10 md:pb-16 border-b border-white/10 overflow-hidden">
        <div className="container-shell">
          <HeroEntrance className="max-w-4xl">
            <p className="eyebrow mb-5">A digital workspace for serious work</p>
            <h1 className="display text-4xl sm:text-6xl md:text-7xl leading-[1.02] sm:leading-[0.98] tracking-[-0.035em] text-[#f5f5f7] mb-6 sm:mb-7 text-balance">
              Every thought, <span className="italic text-accent">connected.</span>
            </h1>
            <p className="text-lg md:text-[20px] leading-8 text-[#a1a1aa] max-w-2xl mb-10">
              Read documents, capture ideas, connect knowledge and organise your professional life in one intelligent workspace.
            </p>
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <Link href="/signup" className="btn-primary">Get started free <ArrowRight size={16} /></Link>
              <Link href="/features" className="btn-secondary">Explore the workspace</Link>
              <a href="#product-preview" className="btn-ghost ml-1">
                <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center"><Play size={13} className="ml-0.5" /></span>
                Watch demonstration
              </a>
            </div>
            <p className="text-sm text-muted">Built for lawyers, students, doctors, writers and researchers. Launch focus: Indian legal professionals.</p>
          </HeroEntrance>

          {/* Product preview */}
          <HeroEntrance delay={0.14} className="mt-14 md:mt-18">
            <HeroWorkspacePreview />
          </HeroEntrance>
        </div>
      </section>

      {/* 4. Problem */}
      <section className="section-pad border-b border-white/10 bg-[#111114]">
        <div className="container-shell">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <FadeIn className="lg:col-span-5">
              <SectionHeading
                eyebrow="The problem"
                title="Professional work is scattered by default."
                description="Reading happens in one place. Notes in another. Research somewhere else. The connections between them — the part that matters — are left to memory."
              />
            </FadeIn>
            <StaggerGrid className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {[
                { title: "Documents pile up", desc: "PDFs, files and attachments live across folders, drives and messages." },
                { title: "Notes lose context", desc: "A note made in haste is hard to trace back to the source that inspired it." },
                { title: "Research drifts away", desc: "Useful references are saved, but rarely connected to the work they support." },
                { title: "Deadlines create pressure", desc: "Dates, drafts and follow-ups sit in separate tools with no single view." },
              ].map((item) => (
                <StaggerItem key={item.title} className="p-6 border border-white/10 rounded-[12px] bg-[#141418] transition-transform duration-200 hover:-translate-y-0.5">
                  <h3 className="font-semibold text-[17px] mb-2">{item.title}</h3>
                  <p className="text-sm leading-7 text-muted">{item.desc}</p>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 5. Pillars */}
      <section className="section-pad border-b border-white/10">
        <div className="container-shell">
          <FadeIn>
            <SectionHeading
              eyebrow="The workspace"
              title="Seven ways to hold your work together."
              description="Agrasandhani is built around the way professionals actually think: by reading, writing, connecting and returning."
              align="center"
            />
          </FadeIn>
          <StaggerGrid className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((p) => (
              <StaggerItem key={p.name}>
                <Link href={p.href} className="paper-card rounded-[14px] p-6 block h-full transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong group">
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-[10px] border border-line bg-bg-soft shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] flex items-center justify-center text-fg group-hover:border-accent/40 transition-colors">
                      <p.icon />
                    </div>
                    {p.status ? <StatusPill status={p.status} /> : null}
                  </div>
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-accent transition-colors">{p.name}</h3>
                  <p className="text-sm leading-7 text-muted">{p.desc}</p>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 6. Profession selector */}
      <section className="section-pad border-b border-white/10 bg-[#0f0f13]">
        <FadeIn className="container-shell">
          <div className="mb-12">
            <SectionHeading
              eyebrow="Made for your profession"
              title="One workspace. Many ways of working."
              description="Choose the context you work in. Agrasandhani adapts the same connected workspace to different professional needs."
            />
          </div>
          <ProfessionSelector />
        </FadeIn>
      </section>

      {/* 7. Paper demo */}
      <section className="section-pad border-b border-white/10">
        <FadeIn className="container-shell">
          <div className="mb-12">
            <SectionHeading
              eyebrow="The writing surface"
              title="The familiarity of paper. The intelligence of software."
              description="Write on a surface that feels calm and readable. Adjust the page to your preference, then keep every note connected to its source."
            />
          </div>
          <PaperDemo />
        </FadeIn>
      </section>

      {/* 8. Multi-document workspace */}
      <section className="section-pad border-b border-white/10 bg-[#111114]">
        <FadeIn className="container-shell">
          <div className="mb-12 grid lg:grid-cols-2 gap-8 items-end">
            <SectionHeading
              eyebrow="Reading & documents"
              title="Keep the source beside your thinking."
              description="Open documents, move between tabs, and keep notes close to what you are reading. No more switching between a reader, a notebook and a folder."
            />
            <div className="flex lg:justify-end">
              <Link href="/pdf-workspace" className="btn-ghost font-medium">Explore PDF workspace <ArrowRight size={15} /></Link>
            </div>
          </div>
          <DocumentWorkspaceDemo />
        </FadeIn>
      </section>

      {/* 9. Knowledge graph */}
      <section className="section-pad border-b border-white/10">
        <FadeIn className="container-shell">
          <div className="mb-12">
            <SectionHeading
              eyebrow="Connected knowledge"
              title="See the relationships, not just the files."
              description="Agrasandhani helps you connect documents, notes, issues and facts. The result is a workspace you can navigate by meaning."
            />
          </div>
          <KnowledgeGraphDemo />
        </FadeIn>
      </section>

      {/* 10. AI */}
      <section className="section-pad border-b border-white/10 bg-[#0f0f13]">
        <FadeIn className="container-shell">
          <div className="mb-12 grid lg:grid-cols-2 gap-8 items-end">
            <SectionHeading
              eyebrow="AI assistant"
              title="Ask questions. See the source."
              description="When AI is available, it should work from your workspace and point back to the original material. Helpful, but never a substitute for professional judgment."
            />
            <div className="flex lg:justify-start">
              <div className="text-sm text-muted max-w-md leading-7">
                <span className="font-medium text-[#f5f5f7]">Status note:</span> AI capabilities are shown as planned/beta examples. Source-linked answers and availability depend on enabled features.
              </div>
            </div>
          </div>
          <AiDemo />
        </FadeIn>
      </section>

      {/* 11. Indian legal workspace */}
      <section className="section-pad border-b border-white/10">
        <div className="container-shell">
          <FadeIn className="grid lg:grid-cols-2 gap-10 items-end mb-12">
            <SectionHeading
              eyebrow="Agrasandhani Legal"
              title="Built for the way Indian legal work actually happens."
              description="A dedicated workspace for matters, hearings, research, evidence and drafting. Designed around Indian practice, with clarity about what is live and what is still in development."
            />
            <div className="flex lg:justify-end">
              <Link href="/solutions/lawyers" className="btn-primary">Explore legal workspace <ArrowRight size={16} /></Link>
            </div>
          </FadeIn>
          <StaggerGrid className="grid md:grid-cols-3 gap-5">
            {[
              { title: "Matters, not just folders", desc: "Keep petitions, orders, notes and tasks together under the matter they belong to.", href: "/solutions/lawyers" },
              { title: "Built around hearings", desc: "See what is coming up, what needs preparation and what is waiting on the record.", href: "/solutions/lawyers" },
              { title: "From record to argument", desc: "Move from reading and evidence to chronology, argument and draft in one place.", href: "/arguments" },
            ].map((c) => (
              <StaggerItem key={c.title}>
                <Link href={c.href} className="p-6 border border-white/10 rounded-[12px] bg-[#141418] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 block h-full group">
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-accent transition-colors">{c.title}</h3>
                  <p className="text-sm leading-7 text-muted">{c.desc}</p>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 12. Case management */}
      <section className="section-pad border-b border-white/10 bg-[#111114]">
        <FadeIn className="container-shell">
          <div className="mb-12">
            <SectionHeading
              eyebrow="Case management"
              title="Your chamber, at a glance."
              description="Track active matters, upcoming work and preparation in a view that feels practical, not noisy. Sample data shown below."
            />
          </div>
          <LegalDashboardDemo />
        </FadeIn>
      </section>

      {/* 13. Court tracking */}
      <section className="section-pad border-b border-white/10">
        <div className="container-shell">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading
                eyebrow="Court tracking"
                title="Know what is coming up."
                description="A planned court-tracking view helps keep hearings and matter dates visible. Coverage, sources and update frequency will be shown transparently before use."
              />
              <div className="mt-8 flex items-center gap-3">
                <StatusPill status="Planned" />
                <span className="text-sm text-muted">Coverage details to be confirmed.</span>
              </div>
            </div>
            <div className="paper-card rounded-[12px] p-6">
              <div className="flex items-center justify-between mb-5">
                <p className="font-medium">Upcoming hearings</p>
                <span className="text-xs text-muted">Sample view</span>
              </div>
              <div className="space-y-3">
                {[
                  { date: "14 May", matter: "Sharma v. State (Sample)", court: "Sample High Court", type: "Hearing" },
                  { date: "16 May", matter: "Patel Commercial Suit (Sample)", court: "Sample District Court", type: "Filing" },
                  { date: "21 May", matter: "Verma Criminal Revision (Sample)", court: "Sample Sessions Court", type: "Hearing" },
                ].map((h) => (
                  <div key={h.matter} className="flex gap-4 p-4 border border-white/10 rounded-[12px] bg-[#111114]">
                    <div className="w-14 shrink-0">
                      <p className="text-sm font-semibold text-[#f5f5f7]">{h.date.split(" ")[0]}</p>
                      <p className="text-xs text-muted">{h.date.split(" ")[1]}</p>
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#f5f5f7] truncate">{h.matter}</p>
                      <p className="text-xs text-muted mt-1">{h.court} · {h.type}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 14. Legal research */}
      <section className="section-pad border-b border-white/10 bg-[#111114]">
        <div className="container-shell">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="paper-card rounded-[12px] overflow-hidden order-2 lg:order-1">
              <div className="px-5 py-3 border-b border-white/10 bg-[#141418] flex items-center gap-2 text-sm text-muted">
                <Search size={15} /><span>Research workspace</span>
                <span className="ml-auto text-xs">Illustrative</span>
              </div>
              <div className="p-6 bg-[#141418]">
                <div className="flex items-center gap-3 px-4 py-3 border border-white/10 rounded-[12px] bg-[#111114] mb-5">
                  <Search size={15} className="text-[#71717a]" />
                  <span className="text-sm text-[#a1a1aa]">natural justice personal hearing reasoned order</span>
                </div>
                <div className="space-y-4">
                  {[
                    { title: "Note: Hearing request not addressed", meta: "From your workspace · Hearing notes", tag: "Note" },
                    { title: "Order_04-02-2026.pdf — paragraph 3", meta: "From this matter · linked to issue", tag: "Document" },
                    { title: "Research reference placeholder", meta: "External source integration · availability to be confirmed", tag: "Planned" },
                  ].map((r) => (
                    <div key={r.title} className="p-4 border border-white/10 rounded-[12px]">
                      <div className="flex items-center justify-between gap-3 mb-1">
                        <p className="text-sm font-medium text-[#f5f5f7]">{r.title}</p>
                        <span className="text-[11px] text-muted border border-white/10 px-2 py-0.5 rounded-[8px]">{r.tag}</span>
                      </div>
                      <p className="text-xs text-muted">{r.meta}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <SectionHeading
                eyebrow="Legal research & legislation"
                title="Research that stays close to the matter."
                description="Bring case notes, documents and research references into the same working context. External legal databases and citation workflows can be connected where integrations are confirmed."
              />
              <ul className="mt-8 space-y-4">
                {["Search across your matter notes and documents.", "Keep research linked to the issue or argument it supports.", "Use AI assistance carefully, with source visibility and review.", "External databases shown only when available and confirmed."].map((t) => (
                  <li key={t} className="flex gap-3 text-[15px] leading-7 text-[#d4d4d8]"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#8b7cf6] shrink-0" />{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 15. Evidence */}
      <section className="section-pad border-b border-white/10">
        <div className="container-shell">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading
                eyebrow="Evidence management"
                title="Every exhibit, in its place."
                description="Organise documents, annexures and supporting material so the record is easier to review, cite and present."
              />
              <div className="mt-8 space-y-4">
                {[
                  { title: "Annexures and exhibits", desc: "Keep supporting documents attached to the matter and easy to find." },
                  { title: "Notes on the record", desc: "Add observations without losing the link to the source page or document." },
                  { title: "Review-ready structure", desc: "Prepare a clear trail from evidence to issue to argument." },
                ].map((f) => (
                  <div key={f.title} className="flex gap-4">
                    <div className="w-9 h-9 rounded-[12px] border border-white/10 bg-[#111114] flex items-center justify-center shrink-0"><FolderOpen size={16} className="text-[#a1a1aa]" /></div>
                    <div>
                      <p className="font-medium mb-1">{f.title}</p>
                      <p className="text-sm leading-7 text-muted">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="paper-card rounded-[12px] p-6 bg-[#141418]">
              <p className="eyebrow mb-4">Evidence register (sample)</p>
              <div className="space-y-3">
                {[
                  { id: "A-1", name: "Impugned notice", type: "Annexure", note: "Dated 02 Jan 2026" },
                  { id: "A-2", name: "Reply to notice", type: "Annexure", note: "Filed 14 Jan 2026" },
                  { id: "A-3", name: "Hearing request", type: "Annexure", note: "Email dated 21 Jan 2026" },
                  { id: "A-4", name: "Impugned order", type: "Annexure", note: "Dated 04 Feb 2026" },
                ].map((e) => (
                  <div key={e.id} className="grid grid-cols-[44px_1fr_auto] sm:grid-cols-[56px_1fr_auto] gap-3 sm:gap-4 items-center p-3 border border-white/10 rounded-[12px] bg-[#111114]">
                    <span className="text-xs font-mono text-[#a1a1aa]">{e.id}</span>
                    <div>
                      <p className="text-sm font-medium text-[#f5f5f7]">{e.name}</p>
                      <p className="text-xs text-muted">{e.note}</p>
                    </div>
                    <span className="text-[11px] text-muted">{e.type}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 16. Argument builder */}
      <section className="section-pad border-b border-white/10 bg-[#0f0f13]">
        <div className="container-shell">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="paper-card rounded-[12px] p-7 bg-[#141418]">
              <p className="eyebrow mb-4">Argument builder (sample)</p>
              <div className="space-y-4">
                <div className="p-4 border border-white/10 rounded-[12px] bg-[#111114]">
                  <p className="text-xs text-muted mb-1">Issue</p>
                  <p className="font-medium">Whether the impugned order violated principles of natural justice.</p>
                </div>
                <div className="pl-5 border-l border-white/10 space-y-4">
                  <div className="p-4 border border-white/10 rounded-[12px]">
                    <p className="text-xs text-muted mb-1">Supporting fact</p>
                    <p className="text-sm leading-7 text-[#d4d4d8]">Personal hearing requested on 21 Jan 2026 (Annexure A-3).</p>
                  </div>
                  <div className="p-4 border border-white/10 rounded-[12px]">
                    <p className="text-xs text-muted mb-1">Record reference</p>
                    <p className="text-sm leading-7 text-[#d4d4d8]">Impugned order notes reply considered but is silent on hearing request (A-4, p.2).</p>
                  </div>
                  <div className="p-4 border border-white/10 rounded-[12px]">
                    <p className="text-xs text-muted mb-1">Relief sought</p>
                    <p className="text-sm leading-7 text-[#d4d4d8]">Set aside order and remit for fresh consideration after hearing.</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <SectionHeading
                eyebrow="Argument builder"
                title="Build the argument on the record."
                description="Structure issues, supporting facts, references and relief in a clear chain. Move from scattered reading to a submission-ready outline."
              />
              <div className="mt-8">
                <Link href="/arguments" className="btn-ghost font-medium">Learn about arguments <ArrowRight size={15} /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 17. Chronology */}
      <section className="section-pad border-b border-white/10">
        <div className="container-shell">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading
                eyebrow="Case chronology"
                title="A timeline you can trust."
                description="Build a clear sequence of events from documents and notes. A good chronology makes preparation, drafting and argument easier."
              />
              <p className="mt-6 text-sm text-muted leading-7">Chronology tools are planned to support event extraction and review. Any generated timeline should be checked against the original record.</p>
            </div>
            <div className="paper-card rounded-[12px] p-7 bg-[#141418]">
              <p className="eyebrow mb-6">Matter timeline (sample)</p>
              <div className="space-y-0">
                {[
                  { date: "02 Jan 2026", event: "Notice issued", source: "Annexure A-1" },
                  { date: "14 Jan 2026", event: "Reply submitted by petitioner", source: "Annexure A-2" },
                  { date: "21 Jan 2026", event: "Personal hearing requested", source: "Annexure A-3" },
                  { date: "04 Feb 2026", event: "Impugned order passed", source: "Annexure A-4" },
                  { date: "12 Mar 2026", event: "Writ petition filed", source: "Petition" },
                ].map((t, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#8b7cf6] mt-2 shrink-0" />
                      {i < 4 ? <div className="w-px flex-1 bg-[#d9d3c8]" /> : null}
                    </div>
                    <div className="pb-6">
                      <p className="text-xs text-muted mb-0.5">{t.date}</p>
                      <p className="text-sm font-medium text-[#f5f5f7]">{t.event}</p>
                      <p className="text-xs text-[#71717a] mt-1">Source: {t.source}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 18. Cross-examination */}
      <section className="section-pad border-b border-white/10 bg-[#111114]">
        <div className="container-shell">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="paper-card rounded-[12px] p-7 bg-[#141418] order-2 lg:order-1">
              <p className="eyebrow mb-4">Cross-examination notes (sample)</p>
              <div className="space-y-3">
                {[
                  { q: "Confirm the date the reply was received.", purpose: "Establish record receipt", ref: "A-2" },
                  { q: "Was a request for personal hearing on record?", purpose: "Foundation for fairness argument", ref: "A-3" },
                  { q: "Where does the order address that request?", purpose: "Expose omission in order", ref: "A-4, p.2" },
                ].map((row, i) => (
                  <div key={i} className="p-4 border border-white/10 rounded-[12px]">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <p className="text-sm font-medium text-[#f5f5f7]">Q{i + 1}. {row.q}</p>
                      <span className="text-[11px] text-muted shrink-0">Ref: {row.ref}</span>
                    </div>
                    <p className="text-xs text-muted">Purpose: {row.purpose}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <SectionHeading
                eyebrow="Cross-examination workspace"
                title="Prepare questions with context."
                description="Organise lines of questioning alongside the documents, contradictions and facts they relate to. Keep preparation structured and reviewable."
              />
              <div className="mt-6">
                <StatusPill status="Planned" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 19. Drafting */}
      <section className="section-pad border-b border-white/10">
        <div className="container-shell">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading
                eyebrow="Legal drafting studio"
                title="Draft with the record beside you."
                description="Prepare notes, applications and arguments in a writing space connected to the matter. Drafting assistance, where offered, should remain reviewable and source-aware."
              />
              <div className="mt-8 flex gap-3 items-center">
                <StatusPill status="Planned" />
                <span className="text-sm text-muted">Draft generation features will be labelled clearly when available.</span>
              </div>
            </div>
            <div className="paper-card rounded-[12px] overflow-hidden">
              <div className="px-5 py-3 border-b border-white/10 bg-[#141418] flex items-center justify-between">
                <span className="text-sm text-muted">Draft — Written submissions (sample)</span>
                <span className="text-xs text-muted">Editor preview</span>
              </div>
              <div className="p-8 bg-[#141418] serif text-[16px] leading-8 text-[#d4d4d8]">
                <p className="font-sans text-xs tracking-[0.12em] uppercase text-[#71717a] mb-5 font-medium">In the Sample High Court</p>
                <p className="mb-4"><span className="font-semibold text-[#f5f5f7]">Subject:</span> Written submissions on behalf of the Petitioner.</p>
                <p className="mb-4">It is respectfully submitted that the impugned order dated 04.02.2026 is liable to be set aside as it was passed in violation of the principles of natural justice.</p>
                <p className="mb-4">The record shows that a specific request for personal hearing was made on 21.01.2026 (Annexure A-3). The impugned order, while noting that a reply was filed, contains <span className="bg-[#2a2540] text-[#f5f5f7] px-1 rounded">no consideration of the hearing request</span>.</p>
                <p className="text-muted">[Further submissions…]</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 20. End-to-end workflow */}
      <section className="section-pad border-b border-white/10 bg-[#111114]">
        <div className="container-shell">
          <FadeIn>
            <SectionHeading
              eyebrow="End-to-end legal workflow"
              title="From first document to final argument."
              description="A single matter can move through the whole workspace without losing context."
              align="center"
            />
          </FadeIn>
          <StaggerGrid className="mt-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4" stagger={0.05}>
            {[
              { step: "01", title: "Import", desc: "Bring in petitions, orders and annexures.", icon: <FilePlus2 size={17} strokeWidth={1.6} className="transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5" /> },
              { step: "02", title: "Review", desc: "Read, highlight and note key passages.", icon: <ReadIcon /> },
              { step: "03", title: "Connect", desc: "Link facts, issues and evidence.", icon: <ConnectIcon /> },
              { step: "04", title: "Build", desc: "Shape chronology and argument structure.", icon: <Layers size={17} strokeWidth={1.6} className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" /> },
              { step: "05", title: "Draft", desc: "Prepare submissions with the record nearby.", icon: <WriteIcon /> },
              { step: "06", title: "Share", desc: "Export or collaborate when ready.", icon: <Share2 size={17} strokeWidth={1.6} className="transition-transform duration-300 group-hover:scale-110 group-hover:translate-x-0.5" /> },
            ].map((s) => (
              <StaggerItem key={s.step}>
                <div className="p-5 border border-white/10 rounded-[12px] bg-[#141418] h-full transition-all duration-200 hover:-translate-y-1 hover:border-line-strong group">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-9 h-9 rounded-[9px] border border-line bg-bg-soft flex items-center justify-center text-fg group-hover:border-accent/40 group-hover:text-accent transition-colors">
                      {s.icon}
                    </div>
                    <span className="text-xs font-mono text-accent">{s.step}</span>
                  </div>
                  <h3 className="font-semibold mb-2 group-hover:text-accent transition-colors">{s.title}</h3>
                  <p className="text-sm leading-6 text-muted">{s.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 21. Platform availability */}
      <section className="section-pad border-b border-white/10">
        <div className="container-shell">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading
                eyebrow="Platform availability"
                title="Designed to work where you do."
                description="Agrasandhani is being built for modern professional environments. Specific platforms, apps and system requirements will be published as they are confirmed."
              />
              <div className="mt-8">
                <Link href="/downloads" className="btn-secondary">View downloads <ArrowRight size={15} /></Link>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { name: "Web", status: "Planned" as const, note: "Browser-based workspace" },
                { name: "Windows", status: "Planned" as const, note: "Desktop application" },
                { name: "macOS", status: "Planned" as const, note: "Desktop application" },
                { name: "Mobile", status: "Planned" as const, note: "Phone & tablet access" },
              ].map((p) => (
                <Link key={p.name} href="/downloads" className="p-5 border border-white/10 rounded-[12px] bg-[#111114] hover:border-white/25 transition-all block group">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <p className="font-medium group-hover:text-accent transition-colors">{p.name}</p>
                    <StatusPill status={p.status} />
                  </div>
                  <p className="text-sm text-muted">{p.note}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 22. Integrations */}
      <section className="section-pad border-b border-white/10 bg-[#0f0f13]">
        <div className="container-shell">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading
                eyebrow="Integrations"
                title="Connect the tools you already rely on."
                description="Integrations will be announced only when they are real and supported. The goal is a workspace that fits into professional life, not another silo."
              />
              <div className="mt-8">
                <Link href="/integrations" className="btn-ghost font-medium">See integrations <ArrowRight size={15} /></Link>
              </div>
            </div>
            <div className="paper-card rounded-[12px] p-7">
              <p className="text-sm font-medium mb-5">Integration areas</p>
              <div className="space-y-4">
                {[
                  { name: "Document import", desc: "PDF and common document formats.", status: "Planned" as const },
                  { name: "Calendar & email", desc: "Scheduling and correspondence context.", status: "Planned" as const },
                  { name: "Legal data sources", desc: "Court and legal information where confirmed.", status: "Planned" as const },
                  { name: "Agrasandhani API", desc: "Infrastructure for court-data access.", status: "Planned" as const },
                ].map((i) => (
                  <Link key={i.name} href="/integrations" className="flex items-start justify-between gap-4 py-3 border-b border-white/10 last:border-b-0 last:pb-0 group">
                    <div>
                      <p className="text-sm font-medium text-[#f5f5f7] group-hover:text-accent transition-colors">{i.name}</p>
                      <p className="text-sm text-muted mt-0.5">{i.desc}</p>
                    </div>
                    <StatusPill status={i.status} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 23. Security */}
      <section className="section-pad border-b border-white/10">
        <div className="container-shell">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading
                eyebrow="Security & confidentiality"
                title="Built for work that must be trusted."
                description="Professional work often involves sensitive material. Agrasandhani is being designed with confidentiality, control and clarity as core requirements."
              />
              <div className="mt-8">
                <Link href="/security" className="btn-secondary">Read security approach <ArrowRight size={15} /></Link>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: Shield, title: "Confidential by design", desc: "A workspace designed to respect the sensitivity of legal and professional material." },
                { icon: FileStack, title: "You control your work", desc: "Clear ownership of documents, notes and workspace content." },
                { icon: Users, title: "Team access controls", desc: "Role-appropriate access for chambers and teams where collaboration is enabled." },
                { icon: CheckSquare, title: "Transparent claims", desc: "Security certifications and compliance details will be published only when confirmed." },
              ].map((s) => (
                <Link key={s.title} href="/security" className="p-6 border border-white/10 rounded-[12px] bg-[#111114] hover:border-white/25 transition-all block group">
                  <div className="w-10 h-10 rounded-[10px] border border-line bg-bg-soft flex items-center justify-center text-fg group-hover:border-accent/40 group-hover:text-accent transition-colors mb-4">
                    <s.icon size={18} strokeWidth={1.6} />
                  </div>
                  <h3 className="font-medium mb-2 group-hover:text-accent transition-colors">{s.title}</h3>
                  <p className="text-sm leading-7 text-muted">{s.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 24. Pricing */}
      <section className="section-pad border-b border-white/10 bg-[#111114]">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Pricing"
            title="Simple plans. Clear value."
            description="Start with a personal workspace. Move to professional or team plans when you need more. Pricing details will be confirmed before launch."
            align="center"
          />
          <div className="mt-14">
            <PricingTable />
          </div>
        </div>
      </section>

      {/* 25. Templates */}
      <section className="section-pad border-b border-white/10">
        <div className="container-shell">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading
                eyebrow="Templates & resources"
                title="Start with structure, not a blank page."
                description="Templates and resources will help professionals begin quickly — from case notes and research briefs to study and writing formats."
              />
              <div className="mt-8">
                <Link href="/templates" className="btn-ghost font-medium">Browse templates <ArrowRight size={15} /></Link>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { name: "Case note", for: "Legal", desc: "Facts, issues, record and next steps." },
                { name: "Hearing prep sheet", for: "Legal", desc: "Arguments, documents and reminders." },
                { name: "Research brief", for: "Research", desc: "Question, sources, findings and gaps." },
                { name: "Study summary", for: "Students", desc: "Concepts, examples and revision cues." },
              ].map((t) => (
                <Link key={t.name} href="/templates" className="p-5 border border-white/10 rounded-[12px] bg-[#141418] hover:border-white/25 transition-all block group">
                  <p className="text-[11px] tracking-[0.1em] uppercase text-[#71717a] mb-2">{t.for}</p>
                  <p className="font-medium mb-1 group-hover:text-accent transition-colors">{t.name}</p>
                  <p className="text-sm leading-6 text-muted">{t.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 26. FAQ */}
      <section className="section-pad border-b border-white/10 bg-[#0f0f13]">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Questions"
            title="A few things people ask."
            align="center"
          />
          <div className="mt-12">
            <Faq />
          </div>
        </div>
      </section>

      {/* 27. Final CTA */}
      <section className="section-pad">
        <div className="container-shell">
          <div className="max-w-4xl mx-auto text-center">
            <p className="eyebrow mb-5">Begin with Agrasandhani</p>
            <h2 className="display text-3xl sm:text-4xl md:text-6xl leading-[1.08] sm:leading-[1.05] tracking-[-0.03em] mb-6">
              Bring your work into one place.
            </h2>
            <p className="text-lg leading-8 text-muted max-w-2xl mx-auto mb-10">
              Read, write, research and connect knowledge in a workspace that feels calm, professional and built for the long run.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/signup" className="btn-primary">Get started free <ArrowRight size={16} /></Link>
              <Link href="/contact" className="btn-secondary">Talk to us</Link>
            </div>
            <p className="mt-6 text-sm text-muted">No pressure. Start with a personal workspace and grow from there.</p>
          </div>
        </div>
      </section>
    </>
  );
}
