"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Menu, X, ArrowRight, LayoutGrid, BookOpen, FileText, Network, Sparkles, FolderOpen, Search, Scale, GitBranch, ListChecks } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { ThemeToggle } from "@/components/site/ThemeProvider";

const navProduct = [
  { label: "Notebooks", href: "/notebooks", desc: "A paper-like space for notes and thinking." },
  { label: "PDF workspace", href: "/pdf-workspace", desc: "Read, annotate and compare documents." },
  { label: "Knowledge graph", href: "/knowledge-graph", desc: "See how your ideas and sources connect." },
  { label: "AI assistant", href: "/ai", desc: "Ask questions with source-linked answers." },
];

const navSolutions = [
  { label: "For lawyers", href: "/solutions/lawyers", desc: "An Indian legal workspace from record to argument." },
  { label: "For students", href: "/solutions/students", desc: "Study, revise and connect coursework." },
  { label: "For doctors", href: "/solutions/doctors", desc: "Organise clinical reading and reference notes." },
  { label: "For writers", href: "/solutions/writers", desc: "Draft, research and structure long-form work." },
  { label: "For researchers", href: "/solutions/researchers", desc: "Build a connected literature trail." },
];

const navResources = [
  { label: "Templates", href: "/templates", desc: "Practical starting points for professional work." },
  { label: "Security", href: "/security", desc: "How we approach privacy and confidentiality." },
  { label: "Help & support", href: "/help", desc: "Guidance for getting started." },
  { label: "Blog", href: "/blog", desc: "Notes on product thinking and workflows." },
];

type MenuKey = "product" | "solutions" | "resources";

const toolsPopupWorkspaces = {
  universal: {
    eyebrow: "Universal Workspace",
    title: "For everyday thinking & research",
    items: [
      { icon: BookOpen, label: "Notebooks", href: "/notebooks", how: "Write on Ivory, Warm, or Lined paper and export to Doc or PDF." },
      { icon: FileText, label: "PDF workspace", href: "/pdf-workspace", how: "Read documents side-by-side with highlights and margin notes." },
      { icon: Network, label: "Knowledge graph", href: "/knowledge-graph", how: "Connect ideas, sources, and facts visually by meaning." },
      { icon: Sparkles, label: "AI assistant", href: "/ai", how: "Ask questions across your workspace with source citations." },
    ],
  },
  legal: {
    eyebrow: "Indian Legal Workspace",
    title: "For matters, hearings & arguments",
    items: [
      { icon: FolderOpen, label: "Evidence register", href: "/evidence", how: "Index annexures, orders, and affidavits linked to issues." },
      { icon: Search, label: "Legal research", href: "/legal-research", how: "Search matter records, notes, and statutes in one trail." },
      { icon: Scale, label: "Case management", href: "/case-management", how: "Track hearings, drafts, and chamber focus from one view." },
      { icon: GitBranch, label: "Argument builder", href: "/arguments", how: "Turn chronology and exhibits into structured submissions." },
      { icon: ListChecks, label: "Cross-examination", href: "/cross-examination", how: "Prepare witness questions tied directly to record pages." },
    ],
  },
};

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [mobileSection, setMobileSection] = useState<MenuKey | null>(null);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    queueMicrotask(() => setMounted(true));
  }, []);

  useEffect(() => {
    if (!toolsOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setToolsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [toolsOpen]);

  const toggle = (menu: MenuKey) => setOpenMenu((p) => (p === menu ? null : menu));
  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
    setToolsOpen(false);
  };

  const menuItems: Record<MenuKey, { label: string; href: string; desc: string }[]> = {
    product: navProduct,
    solutions: navSolutions,
    resources: navResources,
  };
  const menuMeta: Record<MenuKey, { eyebrow: string; title: string; body: string }> = {
    product: {
      eyebrow: "The workspace",
      title: "Read, write and connect what matters.",
      body: "Agrasandhani brings documents, notes, research and structure into one calm place.",
    },
    solutions: {
      eyebrow: "Built for your work",
      title: "One workspace, shaped by profession.",
      body: "Start with a general notebook, or choose a workspace tuned for legal and professional workflows.",
    },
    resources: {
      eyebrow: "Resources",
      title: "Guidance, templates and trust.",
      body: "Practical resources to help you begin, and clear information about how Agrasandhani handles professional work.",
    },
  };

  return (
    <header className="sticky top-0 z-50 bg-bg/90 backdrop-blur-md border-b border-line" onMouseLeave={() => setOpenMenu(null)}>
      <div className="container-shell h-[64px] flex items-center justify-between gap-4 relative">
        <Link href="/" className="shrink-0 flex items-center gap-2.5 z-10 group" aria-label="Agrasandhani home" onClick={closeAll}>
          <span className="w-7 h-7 rounded-[7px] border border-line-strong bg-bg-elev flex items-center justify-center text-fg transition-colors group-hover:border-accent/60">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M12 4.5L5.5 19.5M12 4.5L18.5 19.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M8.2 14.5H15.8"
                stroke="var(--accent)"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="display text-[20px] sm:text-[23px] md:text-[25px] font-bold leading-none tracking-[-0.03em] text-fg">
            Agrasandhani
          </span>
        </Link>

        <nav className="hidden lg:flex items-center justify-center gap-1 absolute left-1/2 -translate-x-1/2" aria-label="Primary">
          {(["product", "solutions"] as const).map((key) => (
            <div key={key} className="relative">
              <button
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[14px] font-medium transition-colors duration-150 ${
                  openMenu === key
                    ? "text-fg bg-bg-soft"
                    : "text-muted hover:text-fg hover:bg-bg-elev"
                }`}
                aria-expanded={openMenu === key}
                aria-haspopup="true"
                onClick={() => toggle(key)}
                onMouseEnter={() => setOpenMenu(key)}
              >
                {key === "product" ? "Workspace" : "Solutions"}
                <ChevronDown size={14} strokeWidth={1.75} className={`mt-0.5 transition-transform duration-200 ${openMenu === key ? "rotate-180" : ""}`} />
              </button>
            </div>
          ))}
          <Link
            href="/notebooks"
            className="px-3.5 py-2 rounded-full text-[14px] font-medium text-muted hover:text-fg hover:bg-bg-elev transition-colors duration-150"
          >
            Notepad
          </Link>
          <button
            type="button"
            onClick={() => {
              setOpenMenu(null);
              setToolsOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[14px] font-medium text-accent hover:bg-accent/10 transition-colors duration-150"
          >
            <LayoutGrid size={14} />
            Tools
          </button>
          <Link
            href="/pricing"
            className="px-3.5 py-2 rounded-full text-[14px] font-medium text-muted hover:text-fg hover:bg-bg-elev transition-colors duration-150"
          >
            Pricing
          </Link>
        </nav>

        <div className="flex items-center gap-2.5 md:gap-3.5 ml-auto lg:ml-0 z-10">
          <ThemeToggle />
          <Link
            href="/signup"
            className="hidden sm:inline-flex btn-primary !py-2 !px-4 !text-[13px]"
          >
            Early access <ArrowRight size={14} />
          </Link>
          <button
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 -mr-1 text-[#f5f5f7] border border-white/10 hover:border-white/25 hover:bg-white/[0.05] rounded-full transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => { setMobileOpen((v) => !v); setOpenMenu(null); }}
          >
            {mobileOpen ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {openMenu && (
          <motion.div
            key="desktop-mega-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block absolute left-0 right-0 top-full bg-[#111116]/98 backdrop-blur-xl border-b border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
          >
            <div className="container-shell py-9 grid grid-cols-12 gap-10">
              <div className="col-span-4 pr-10 border-r border-white/10">
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#c4b8ff] mb-3">{menuMeta[openMenu].eyebrow}</p>
                <p className="display text-[28px] leading-[1.15] tracking-[-0.02em] text-[#f5f5f7] mb-3 font-semibold">
                  {menuMeta[openMenu].title}
                </p>
                <p className="text-[14px] leading-6 text-[#a1a1aa] max-w-sm">{menuMeta[openMenu].body}</p>
              </div>
              <div className="col-span-8 grid grid-cols-2 gap-x-8 gap-y-2">
                {menuItems[openMenu].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex items-start justify-between gap-4 p-3.5 rounded-[12px] hover:bg-white/[0.04] border border-transparent hover:border-white/10 transition-all"
                    onClick={() => setOpenMenu(null)}
                  >
                    <div>
                      <p className="text-[15px] font-medium text-[#f5f5f7] group-hover:text-[#c4b8ff] transition-colors mb-1">{item.label}</p>
                      <p className="text-[13px] leading-5 text-[#a1a1aa]">{item.desc}</p>
                    </div>
                    <ArrowRight size={14} className="mt-1 text-[#71717a] group-hover:text-[#c4b8ff] group-hover:translate-x-0.5 transition-all shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav-drawer"
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-white/10 bg-[#0c0c10]"
          >
          <div className="container-shell py-4 max-h-[calc(100dvh-130px)] overflow-y-auto">
            <nav aria-label="Mobile primary" className="flex flex-col">
              {(["product", "solutions", "resources"] as const).map((key) => (
                <div key={key} className="border-b border-white/10">
                  <button
                    className="w-full flex items-center justify-between py-4 text-[16px] text-[#f5f5f7]"
                    onClick={() => setMobileSection(mobileSection === key ? null : key)}
                    aria-expanded={mobileSection === key}
                    aria-controls={`mobile-${key}`}
                  >
                    <span className="font-medium">{key === "product" ? "Product" : key === "solutions" ? "Solutions" : "Resources"}</span>
                    <ChevronDown size={18} strokeWidth={1.5} className={`text-[#a1a1aa] transition-transform duration-200 ${mobileSection === key ? "rotate-180" : ""}`} />
                  </button>
                  {mobileSection === key && (
                    <div id={`mobile-${key}`} className="pb-4 pl-1">
                      {menuItems[key].map((item) => (
                        <Link key={item.href} href={item.href} className="block py-2.5 pr-4" onClick={closeAll}>
                          <p className="text-[15px] text-[#f5f5f7]">{item.label}</p>
                          <p className="text-[13px] leading-5 text-[#a1a1aa] mt-0.5">{item.desc}</p>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link href="/pricing" className="py-4 text-[16px] font-medium text-[#f5f5f7] border-b border-white/10" onClick={closeAll}>
                Pricing
              </Link>
              <button
                type="button"
                className="py-4 text-[16px] font-medium text-accent border-b border-white/10 flex items-center justify-between"
                onClick={() => {
                  setMobileOpen(false);
                  setToolsOpen(true);
                }}
              >
                <span className="inline-flex items-center gap-2"><LayoutGrid size={16} /> Explore all tools</span>
                <ArrowRight size={15} />
              </button>
              <div className="pt-6 flex flex-col gap-3">
                <Link
                  href="/signup"
                  className="btn-primary justify-center !py-3 !px-5 !text-[15px]"
                  onClick={closeAll}
                >
                  Join early access <ArrowRight size={15} />
                </Link>
                <Link
                  href="/notebooks"
                  className="inline-flex items-center justify-center px-5 py-3 text-[15px] font-medium text-[#f5f5f7] border border-white/15 rounded-full hover:bg-white/[0.06] transition-colors"
                  onClick={closeAll}
                >
                  Open Notepad
                </Link>
              </div>
            </nav>
          </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tools Popup Modal (portaled to document.body to escape header backdrop-blur containing block) */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {toolsOpen && (
              <motion.div
                key="tools-modal-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setToolsOpen(false)}
                className="fixed inset-0 z-[90] bg-black/65 backdrop-blur-sm flex items-start justify-center p-4 sm:p-6 pt-12 sm:pt-16 overflow-y-auto"
              >
                <motion.div
                  key="tools-modal-card"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Workspace tools overview"
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-4xl rounded-[16px] border border-line-strong bg-bg-elev shadow-[0_24px_80px_rgba(0,0,0,0.55)] overflow-hidden my-auto"
                >
                  <div className="px-6 py-4 border-b border-line bg-bg flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">How tools work</p>
                      <h2 className="display text-xl font-semibold text-fg mt-0.5">Two workspaces, connected tools</h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setToolsOpen(false)}
                      aria-label="Close tools popup"
                      className="w-9 h-9 rounded-full border border-line bg-bg-elev flex items-center justify-center text-muted hover:text-fg hover:border-line-strong transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <div className="p-6 grid md:grid-cols-2 gap-6">
                    {([toolsPopupWorkspaces.universal, toolsPopupWorkspaces.legal] as const).map((ws) => (
                      <div key={ws.eyebrow} className="rounded-[12px] border border-line bg-bg p-5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent mb-1">{ws.eyebrow}</p>
                        <p className="text-sm font-medium text-fg mb-4">{ws.title}</p>
                        <div className="space-y-2.5">
                          {ws.items.map((tool) => (
                            <Link
                              key={tool.href}
                              href={tool.href}
                              onClick={closeAll}
                              className="flex items-start gap-3 p-3 rounded-[10px] border border-transparent hover:border-line hover:bg-bg-elev transition-all group"
                            >
                              <div className="w-8 h-8 rounded-[8px] border border-line bg-bg-soft flex items-center justify-center text-accent shrink-0 mt-0.5">
                                <tool.icon size={15} />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="text-sm font-medium text-fg group-hover:text-accent transition-colors flex items-center justify-between gap-2">
                                  <span>{tool.label}</span>
                                  <ArrowRight size={13} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                </p>
                                <p className="text-xs leading-5 text-muted mt-0.5">{tool.how}</p>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </header>
  );
}
