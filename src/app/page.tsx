import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, FolderOpen, GitBranch, Shield, Scale, Search, Network } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusPill } from "@/components/ui/StatusPill";
import { HeroEntrance, FadeIn, StaggerGrid, StaggerItem, ScrollParallaxCard, InteractiveCard } from "@/components/ui/MotionPrimitives";
import { HeroWorkspacePreview, UnifiedPlayground, Faq } from "@/components/home/HomeInteractive";
import { ReadIcon, WriteIcon, ConnectIcon } from "@/components/ui/PillarIcons";

const howItWorks = [
  {
    step: "01",
    title: "Add a matter",
    desc: "Keep petitions, orders, annexures and hearing dates under one matter instead of scattered folders.",
    icon: FolderOpen,
  },
  {
    step: "02",
    title: "Review a document",
    desc: "Read PDFs side-by-side with your notes, highlight key passages and keep page references intact.",
    icon: ReadIcon,
  },
  {
    step: "03",
    title: "Connect a note",
    desc: "Link observations, evidence and legal issues into a clear trail from record to argument.",
    icon: ConnectIcon,
  },
];

const coreServices = [
  {
    icon: Scale,
    title: "Case & matter management",
    desc: "Track active matters, upcoming hearings, draft deadlines and chamber tasks from one dashboard.",
    href: "/case-management",
    cta: "Explore Case Management",
  },
  {
    icon: FolderOpen,
    title: "Evidence & annexure register",
    desc: "Index annexures, orders, affidavits and correspondence with page ranges and linked issues.",
    href: "/evidence",
    cta: "Explore Evidence",
  },
  {
    icon: Search,
    title: "Legal research & citations",
    desc: "Search across matter records, chamber notes and statutory references without losing your trail.",
    href: "/legal-research",
    cta: "Explore Research",
  },
  {
    icon: GitBranch,
    title: "Arguments & cross-examination",
    desc: "Structure Issue → Fact → Record → Relief outlines and prepare witness question sheets.",
    href: "/arguments",
    cta: "Explore Arguments",
  },
  {
    icon: WriteIcon,
    title: "Open Notepad & PDF workspace",
    desc: "Write on 3D paper with zero sign-in, read PDFs side-by-side, and export to Word (.doc) or PDF.",
    href: "/notebooks",
    cta: "Open Notepad",
  },
  {
    icon: Network,
    title: "Knowledge graph & AI assistant",
    desc: "Connect ideas visually across documents and ask questions grounded in your own saved files.",
    href: "/knowledge-graph",
    cta: "Explore Graph",
  },
];

export default function Home() {
  return (
    <>
      {/* 1. Hero — Split Editorial + Live Snapshot */}
      <section className="relative pt-12 md:pt-20 pb-14 md:pb-20 border-b border-white/10 overflow-hidden">
        <div aria-hidden="true" className="hero-grid absolute inset-0 pointer-events-none opacity-65" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)" }}
        />
        <div className="container-shell relative z-10">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-12 items-center">
            <HeroEntrance>
              <div className="flex flex-wrap items-center gap-2.5 mb-6">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-line bg-bg-elev text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  For Indian legal professionals
                </span>
                <StatusPill status="Beta" />
                <span className="text-xs text-muted">Early access</span>
              </div>

              <h1 className="display text-4xl sm:text-5xl md:text-[58px] leading-[1.03] tracking-[-0.03em] text-fg mb-5 text-balance">
                Organise matters, read case files, and connect notes to <span className="italic text-accent">arguments.</span>
              </h1>

              <p className="text-base sm:text-lg leading-8 text-muted max-w-xl mb-8">
                Agrasandhani brings petitions, orders, evidence and chamber notes into one calm workspace—so you move from first document to final submission without losing context.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mb-8">
                <a href="#sample-workspace" className="btn-primary group">
                  Try the sample workspace <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                </a>
                <Link href="/notebooks" className="btn-secondary">
                  Open Notepad (no sign-in)
                </Link>
                <a href="#try-tools" className="btn-ghost px-2 font-medium">
                  Try live tools
                </a>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-6 border-t border-line max-w-lg">
                <div>
                  <p className="text-sm font-semibold text-fg">Zero sign-in</p>
                  <p className="text-xs text-muted mt-0.5">Instant Notepad &amp; export</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-fg">Linked record</p>
                  <p className="text-xs text-muted mt-0.5">Exhibits tied to issues</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-fg">Doc &amp; PDF</p>
                  <p className="text-xs text-muted mt-0.5">One-click note export</p>
                </div>
              </div>
            </HeroEntrance>

            {/* Right: Layered Chamber Snapshot Card */}
            <HeroEntrance delay={0.14}>
              <div className="relative" style={{ perspective: "1200px" }}>
                <div className="bento-card rounded-[20px] p-5 sm:p-6 border border-line-strong shadow-[0_24px_70px_rgba(0,0,0,0.32)]">
                  <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-line">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]/75" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]/75" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]/75" />
                      <span className="ml-2 text-xs font-medium text-muted">Active matter</span>
                    </div>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-md border border-accent/40 bg-accent/10 text-accent">
                      Sample
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="p-4 rounded-[12px] border border-line bg-bg">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <p className="text-sm font-semibold text-fg">Sharma v. State</p>
                        <span className="text-[11px] text-accent font-medium">Hearing · 14 May</span>
                      </div>
                      <p className="text-xs text-muted">Sample High Court · Writ Petition (Civil)</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3.5 rounded-[12px] border border-line bg-bg">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-accent mb-1">Key Exhibit</p>
                        <p className="text-xs font-medium text-fg">A-3 · Hearing request</p>
                        <p className="text-[11px] text-muted mt-0.5">21 Jan 2026 · p. 35</p>
                      </div>
                      <div className="p-3.5 rounded-[12px] border border-line bg-bg">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-accent mb-1">Linked Issue</p>
                        <p className="text-xs font-medium text-fg">Natural justice</p>
                        <p className="text-[11px] text-muted mt-0.5">3 docs · 2 notes</p>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-[12px] border border-accent/30 bg-accent/10 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold text-fg">Argument outline ready</p>
                        <p className="text-[11px] text-muted">Non-speaking order on hearing prayer</p>
                      </div>
                      <a href="#sample-workspace" className="text-xs font-semibold text-accent shrink-0 hover:underline">
                        Open →
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* 2. One Believable Product Example */}
      <section id="sample-workspace" className="section-pad border-b border-white/10 bg-[#111114] scroll-mt-20">
        <div className="container-shell">
          <FadeIn className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Sample workspace"
              title="Add a matter, review a document, connect a note."
              description="Click any file, workspace section, or connected note below. All content shown here is sample data."
            />
            <span className="text-xs px-3 py-1.5 rounded-full border border-line bg-bg text-muted shrink-0 self-start md:self-auto">
              Sample data · Prototype preview
            </span>
          </FadeIn>

          <ScrollParallaxCard>
            <div className="p-1.5 sm:p-2 rounded-[24px] border border-line-strong bg-bg-soft/35 shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
              <HeroWorkspacePreview />
            </div>
          </ScrollParallaxCard>
        </div>
      </section>

      {/* 3. Three-Step How It Works */}
      <section id="how-it-works" className="section-pad border-b border-white/10 scroll-mt-20">
        <div className="container-shell">
          <FadeIn className="mb-10">
            <SectionHeading
              eyebrow="How it works"
              title="Three steps from scattered files to clear preparation."
              align="center"
            />
          </FadeIn>
          <StaggerGrid className="grid md:grid-cols-3 gap-5" stagger={0.08}>
            {howItWorks.map((item) => (
              <StaggerItem key={item.step}>
                <InteractiveCard className="bento-card p-6 sm:p-7 rounded-[16px] flex flex-col justify-between h-full group hover:border-accent/45 transition-colors">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-10 h-10 rounded-[10px] border border-line bg-bg-soft flex items-center justify-center text-accent group-hover:scale-110 group-hover:border-accent/40 transition-all duration-300">
                        <item.icon size={18} />
                      </div>
                      <span className="text-xs font-mono text-accent">{item.step}</span>
                    </div>
                    <h3 className="font-semibold text-lg text-fg group-hover:text-accent transition-colors mb-2">{item.title}</h3>
                    <p className="text-sm leading-7 text-muted">{item.desc}</p>
                  </div>
                </InteractiveCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3b. Interactive Tools Playground */}
      <section id="try-tools" className="section-pad border-b border-white/10 bg-[#111114] scroll-mt-20">
        <FadeIn className="container-shell">
          <div className="mb-10">
            <SectionHeading
              eyebrow="Interactive tools"
              title="Try the 3D Notebook, Knowledge Graph, and Chamber Admin."
              description="Switch tabs below to write and export notes, explore connected legal facts, or manage sample chamber matters."
            />
          </div>
          <UnifiedPlayground />
        </FadeIn>
      </section>

      {/* 4. Core Services + Other Professions Strip */}
      <section className="section-pad border-b border-white/10 bg-[#0f0f13]">
        <div className="container-shell">
          <FadeIn className="mb-10">
            <SectionHeading
              eyebrow="Core services"
              title="Essential services for serious legal and knowledge work."
              description="Everything you need to manage matters, index evidence, research, draft arguments, and connect notes."
            />
          </FadeIn>
          <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10" stagger={0.05}>
            {coreServices.map((b) => (
              <StaggerItem key={b.title}>
                <InteractiveCard className="h-full">
                  <Link
                    href={b.href}
                    className="bento-card rounded-[16px] p-6 sm:p-7 flex flex-col justify-between h-full hover:border-accent/45 transition-colors group"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-[10px] border border-line bg-bg-soft flex items-center justify-center text-accent group-hover:scale-110 group-hover:border-accent/40 transition-all duration-300 mb-5">
                        <b.icon size={18} />
                      </div>
                      <h3 className="font-semibold text-lg text-fg group-hover:text-accent transition-colors mb-2">
                        {b.title}
                      </h3>
                      <p className="text-sm leading-7 text-muted mb-6">{b.desc}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                      {b.cta} <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                </InteractiveCard>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="rounded-[14px] border border-line bg-bg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-fg">For other professionals</p>
              <p className="text-xs text-muted mt-0.5">
                The same connected notebook also adapts for academic study, clinical reading, long-form writing, and research.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              {[
                { label: "Students", href: "/solutions/students" },
                { label: "Doctors", href: "/solutions/doctors" },
                { label: "Writers", href: "/solutions/writers" },
                { label: "Researchers", href: "/solutions/researchers" },
              ].map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  className="text-xs px-3 py-1.5 rounded-full border border-line bg-bg-elev text-muted hover:text-fg hover:border-line-strong transition-colors"
                >
                  {p.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Honest Availability & Security Note */}
      <section className="section-pad border-b border-white/10">
        <div className="container-shell">
          <FadeIn className="mb-10">
            <SectionHeading
              eyebrow="Current status & security"
              title="Clear about what is ready today and what is planned."
            />
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="paper-card p-6 sm:p-7">
              <div className="flex items-center gap-2.5 mb-4">
                <CheckCircle2 size={18} className="text-accent" />
                <h3 className="font-semibold text-base text-fg">Available to try today</h3>
              </div>
              <ul className="space-y-3 text-sm text-muted">
                <li className="flex gap-2.5"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" /><span><strong className="text-fg font-medium">Open Notepad:</strong> Write in your browser with zero sign-in and export to Word (.doc) or PDF.</span></li>
                <li className="flex gap-2.5"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" /><span><strong className="text-fg font-medium">Interactive previews:</strong> Explore the sample matter workspace, evidence register, and legal research search.</span></li>
              </ul>
            </div>

            <div className="paper-card p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2.5 mb-4">
                <div className="flex items-center gap-2.5">
                  <Clock size={18} className="text-muted" />
                  <h3 className="font-semibold text-base text-fg">In development / planned</h3>
                </div>
                <Link href="/security" className="inline-flex items-center gap-1.5 text-xs text-accent hover:underline">
                  <Shield size={13} /> Security approach
                </Link>
              </div>
              <ul className="space-y-3 text-sm text-muted">
                <li className="flex gap-2.5"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-muted shrink-0" /><span>Cloud accounts, chamber team sharing, court-date tracking, and source-linked AI assistance.</span></li>
                <li className="flex gap-2.5"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-muted shrink-0" /><span>Certifications, court coverage, and final pricing will be published only when confirmed.</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Compact FAQ */}
      <section className="section-pad border-b border-white/10 bg-[#111114]">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Questions"
            title="Common questions."
            align="center"
          />
          <div className="mt-10">
            <Faq />
          </div>
        </div>
      </section>

      {/* 7. Final Action */}
      <section className="section-pad">
        <div className="container-shell">
          <div className="bento-card rounded-[24px] p-8 sm:p-14 relative overflow-hidden text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(600px 300px at 50% 0%, rgba(197, 164, 116, 0.12) 0%, transparent 75%)",
              }}
            />
            <div className="relative z-10 max-w-2xl mx-auto">
              <p className="eyebrow mb-4">Early access</p>
              <h2 className="display text-3xl sm:text-5xl leading-[1.08] tracking-[-0.03em] mb-5">
                Try the workspace or join early access.
              </h2>
              <p className="text-base sm:text-lg leading-8 text-muted mb-8">
                Open the Notepad immediately without an account, or leave your email for early access to Agrasandhani Legal.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link href="/notebooks" className="btn-primary">
                  Open Notepad <ArrowRight size={16} />
                </Link>
                <Link href="/signup" className="btn-secondary">
                  Join early access list
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
