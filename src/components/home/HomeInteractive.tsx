"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, FileText, Link2, Calendar, Shield, MessageSquare, CheckCircle2, Clock, MapPin, BookOpen, Scale, ChevronDown, Play, Pause, FileDown, Printer, Plus, X } from "lucide-react";

const heroDocs = [
  {
    id: "petition",
    name: "Petition.pdf",
    section: "Matters",
    eyebrow: "Document",
    title: "Writ Petition (Civil) — Sample",
    subtitle: "A sample matter used to demonstrate the workspace.",
    paragraphs: [
      { num: "1.", text: "The petitioner approaches this Hon'ble Court seeking appropriate relief against the impugned notice and order dated 4 February 2026." },
      { num: "2.", text: "The petitioner submitted a detailed reply on 14 January 2026 and specifically requested a personal hearing on 21 January 2026. ", highlight: "The request for hearing was not considered in the impugned order." },
      { num: "3.", text: "The omission renders the order vulnerable on the settled principles of natural justice and procedural fairness." },
    ],
    connected: [
      { type: "Note", title: "Hearing request not addressed", desc: "Link this to the argument on natural justice. Check Annexure B date.", targetId: "notes" },
      { type: "Source", title: "Order_04-02-2026.pdf", desc: "Page 2: “Reply was considered…” — no mention of hearing.", targetId: "order" },
      { type: "Issue", title: "Natural justice", desc: "3 connected documents · 2 notes", targetId: "annexure" },
    ],
  },
  {
    id: "order",
    name: "Order_04-02-2026.pdf",
    section: "All documents",
    eyebrow: "Impugned order",
    title: "Order dated 4 February 2026 — Sample",
    subtitle: "Sample Authority · Order confirming demand without hearing discussion.",
    paragraphs: [
      { num: "1.", text: "The noticee filed a written reply on 14 January 2026 contesting the proposed demand on limitation and procedural grounds." },
      { num: "2.", text: "Upon perusal of the reply on record, the submissions are found untenable. ", highlight: "Demand is hereby confirmed as proposed in the show cause notice." },
      { num: "3.", text: "No separate discussion appears regarding the written request for personal hearing submitted on 21 January 2026." },
    ],
    connected: [
      { type: "Source", title: "Petition.pdf", desc: "Paragraph 2 challenges the omission of personal hearing.", targetId: "petition" },
      { type: "Note", title: "Hearing notes", desc: "Flag non-speaking order on hearing request.", targetId: "notes" },
      { type: "Source", title: "Annexure B — Reply", desc: "Contains explicit request for personal hearing.", targetId: "annexure" },
    ],
  },
  {
    id: "notes",
    name: "Hearing notes",
    section: "Notebooks",
    eyebrow: "Notebook",
    title: "Hearing Notes — Preparation",
    subtitle: "Private chamber note · linked to Sharma v. State (Sample).",
    paragraphs: [
      { num: "1.", text: "Open with chronology: Notice (02 Jan) → Reply (14 Jan) → Hearing request (21 Jan) → Impugned order (04 Feb)." },
      { num: "2.", text: "Lead submission: ", highlight: "Violation of audi alteram partem — personal hearing was sought in writing before the order was passed." },
      { num: "3.", text: "Keep Annexure B page 4 marked for quick reference during oral arguments." },
    ],
    connected: [
      { type: "Source", title: "Petition.pdf", desc: "Prayer clause seeks remand for fresh hearing.", targetId: "petition" },
      { type: "Source", title: "Order_04-02-2026.pdf", desc: "Silent on 21 January hearing request.", targetId: "order" },
      { type: "Source", title: "Annexure B — Reply", desc: "Dated 14 January 2026 with acknowledgement.", targetId: "annexure" },
    ],
  },
  {
    id: "annexure",
    name: "Annexure B — Reply",
    section: "Research",
    eyebrow: "Annexure",
    title: "Reply to Show Cause Notice — Sample",
    subtitle: "Filed 14 January 2026 · Acknowledgement receipt attached.",
    paragraphs: [
      { num: "1.", text: "The noticee submits this detailed reply without prejudice to preliminary objections on jurisdiction and limitation." },
      { num: "2.", text: "All supporting invoices and reconciliation statements are enclosed herewith for verification by the authority." },
      { num: "3.", text: "Prayer: ", highlight: "Drop proceedings, or grant an opportunity of personal hearing prior to any adverse order." },
    ],
    connected: [
      { type: "Source", title: "Petition.pdf", desc: "Relied upon in paragraph 2 of the writ petition.", targetId: "petition" },
      { type: "Note", title: "Hearing notes", desc: "Cite page 4 acknowledgement at hearing.", targetId: "notes" },
      { type: "Source", title: "Order_04-02-2026.pdf", desc: "Notes reply was filed, ignores hearing prayer.", targetId: "order" },
    ],
  },
];

const workspaceViews: Record<string, { label: string; docId: string }> = {
  "All documents": { label: "All documents", docId: "order" },
  Notebooks: { label: "Notebooks", docId: "notes" },
  Matters: { label: "Matters", docId: "petition" },
  Research: { label: "Research", docId: "annexure" },
  Recent: { label: "Recent", docId: "notes" },
};

export function HeroWorkspacePreview() {
  const [activeSection, setActiveSection] = useState("Matters");
  const [activeDocId, setActiveDocId] = useState("petition");
  const doc = heroDocs.find((d) => d.id === activeDocId) ?? heroDocs[0];

  const selectSection = (section: string) => {
    setActiveSection(section);
    const mapped = workspaceViews[section];
    if (mapped) setActiveDocId(mapped.docId);
  };

  return (
    <div id="product-preview" className="scroll-mt-28">
      <div className="paper-card rounded-[20px] overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.45)] border border-white/10">
        <div className="bg-[#18181d] border-b border-white/10 px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]/75" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]/75" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]/75" />
            <span className="ml-4 text-sm text-muted hidden sm:inline">Agrasandhani — Workspace</span>
          </div>
          <span className="text-xs text-[#71717a]">Interactive preview · sample content</span>
        </div>
        <div className="grid lg:grid-cols-[260px_1fr_300px] lg:min-h-[520px] bg-[#111114]">
          {/* Left: library */}
          <div className="border-b lg:border-b-0 lg:border-r border-white/10 p-5 bg-[#0f0f13]">
            <p className="text-[11px] tracking-[0.14em] uppercase text-[#71717a] mb-4">Workspace</p>
            <div className="space-y-1.5 mb-6" role="tablist" aria-label="Workspace sections">
              {Object.keys(workspaceViews).map((item) => {
                const isActive = activeSection === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => selectSection(item)}
                    className={`w-full text-left px-3 py-2 text-sm rounded-[12px] transition-colors ${
                      isActive
                        ? "bg-[#141418] border border-white/10 text-[#f5f5f7] font-medium"
                        : "border border-transparent text-[#a1a1aa] hover:text-[#f5f5f7] hover:bg-white/[0.04]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] tracking-[0.14em] uppercase text-[#71717a] mb-3">Open matter</p>
            <div className="space-y-1.5" role="tablist" aria-label="Open matter documents">
              {heroDocs.map((f) => {
                const isActive = activeDocId === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveDocId(f.id);
                      setActiveSection(f.section);
                    }}
                    className={`w-full text-left flex items-center gap-2.5 px-3 py-2 rounded-[12px] text-sm transition-colors ${
                      isActive
                        ? "bg-[#27272f] text-[#f5f5f7] font-medium"
                        : "text-[#a1a1aa] hover:text-[#f5f5f7] hover:bg-white/[0.04]"
                    }`}
                  >
                    <FileText size={14} className="shrink-0 text-[#71717a]" />
                    <span className="truncate">{f.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center: document */}
          <div className="border-b lg:border-b-0 lg:border-r border-white/10 bg-[#141418] p-5 sm:p-7 md:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-2xl"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted mb-6">
                  <span>{activeSection}</span>
                  <span className="text-[#b8b1a5]">/</span>
                  <span>Sharma v. State (Sample)</span>
                  <span className="text-[#b8b1a5]">/</span>
                  <span className="text-[#f5f5f7]">{doc.name}</span>
                </div>
                <p className="text-[11px] tracking-[0.14em] uppercase text-[#71717a] mb-3">{doc.eyebrow}</p>
                <h2 className="display text-3xl md:text-4xl tracking-[-0.02em] leading-tight mb-3">{doc.title}</h2>
                <p className="text-sm text-muted mb-7 pb-6 border-b border-white/10">{doc.subtitle}</p>
                <div className="serif text-[17px] leading-[1.9] text-[#d4d4d8] space-y-5">
                  {doc.paragraphs.map((p) => (
                    <p key={p.num}>
                      <span className="text-muted">{p.num}</span> {p.text}
                      {p.highlight ? (
                        <span className="bg-[#2a2540] text-[#f5f5f7] px-1 rounded">{p.highlight}</span>
                      ) : null}
                    </p>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: connected panel */}
          <div className="p-5 bg-[#111114]">
            <p className="text-[11px] tracking-[0.14em] uppercase text-[#71717a] mb-4">Connected to this passage</p>
            <div className="space-y-3">
              {doc.connected.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => {
                    const target = heroDocs.find((d) => d.id === item.targetId);
                    if (target) {
                      setActiveDocId(target.id);
                      setActiveSection(target.section);
                    }
                  }}
                  className="w-full text-left p-4 rounded-[12px] border border-white/10 bg-[#141418] hover:border-white/25 transition-all block group"
                >
                  <p className="text-xs text-muted mb-1">{item.type}</p>
                  <p className="text-sm font-medium text-[#f5f5f7] group-hover:text-[#c4b8ff] transition-colors mb-1">{item.title}</p>
                  <p className="text-xs leading-5 text-muted">{item.desc}</p>
                </button>
              ))}
            </div>
            <div className="mt-6 pt-5 border-t border-white/10">
              <p className="text-xs text-muted leading-6">Click any document, section, or connected item to inspect it.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProfessionSelector() {
  const professions = [
    { id: "lawyer", label: "Lawyer", title: "A chamber that keeps every matter connected.", desc: "Read case files, track hearings, manage evidence and build arguments from the same workspace.", points: ["Case files and evidence in one place", "Hearings, tasks and timelines", "Research linked to the matter"], href: "/solutions/lawyers" },
    { id: "student", label: "Student", title: "Study material that stays connected.", desc: "Keep PDFs, notes and revision in one place so concepts are easier to find and remember.", points: ["Annotate readings and lectures", "Connect concepts across subjects", "Build revision from your own notes"], href: "/solutions/students" },
    { id: "doctor", label: "Doctor", title: "Clinical knowledge, organised with care.", desc: "Keep reference reading, case notes and research together in a calm, searchable workspace.", points: ["Structured clinical notes", "Reference library and highlights", "Private, professional workspace"], href: "/solutions/doctors" },
    { id: "writer", label: "Writer", title: "A writing desk for long-form thinking.", desc: "Draft, research and restructure without losing the thread between source and story.", points: ["Drafts beside research", "Source-linked notes", "Structure that grows with the work"], href: "/solutions/writers" },
    { id: "researcher", label: "Researcher", title: "A trail of evidence you can follow.", desc: "Collect sources, annotate papers and connect findings into a knowledge graph you can trust.", points: ["Literature and highlights", "Connected claims and sources", "Exportable, reviewable notes"], href: "/solutions/researchers" },
  ] as const;
  const [active, setActive] = useState<(typeof professions)[number]["id"]>("lawyer");
  const current = professions.find((p) => p.id === active)!;

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-stretch">
      <div className="lg:col-span-4 flex flex-col">
        <div className="flex lg:flex-col flex-wrap gap-2" role="tablist" aria-label="Choose a profession">
          {professions.map((p) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={active === p.id}
              onClick={() => setActive(p.id)}
              className={`text-left px-4 py-3 rounded-[12px] border text-[15px] font-medium transition-all ${active === p.id ? "bg-[#8b7cf6] text-white border-[#8b7cf6] shadow-sm" : "bg-transparent text-[#d4d4d8] border-white/15 hover:border-white/30 hover:bg-[#1a1a20]"}`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
      <div className="lg:col-span-8 paper-card rounded-[12px] p-5 sm:p-7 md:p-9 min-h-[280px] sm:min-h-[320px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow mb-4">Workspace for {current.label.toLowerCase()}s</p>
            <h3 className="display text-3xl md:text-4xl leading-tight tracking-[-0.02em] mb-4">{current.title}</h3>
            <p className="text-muted leading-8 text-[17px] max-w-2xl mb-7">{current.desc}</p>
            <ul className="space-y-3 mb-8">
              {current.points.map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-[15px] text-[#d4d4d8]">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#8b7cf6] shrink-0" />
                  {pt}
                </li>
              ))}
            </ul>
            <Link href={current.href} className="btn-ghost font-medium">
              Explore {current.label.toLowerCase()} workspace <ArrowRight size={15} />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function PaperDemo() {
  const [tone, setTone] = useState<"ivory" | "warm" | "lined">("ivory");
  const [size, setSize] = useState(16);
  const [tilt3d, setTilt3d] = useState(true);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const noteRef = useRef<HTMLDivElement>(null);

  const tones = {
    ivory: { surfaceClass: "bg-bg-elev", label: "Ivory" },
    warm: { surfaceClass: "bg-[#F3ECD9]", label: "Warm paper" },
    lined: { surfaceClass: "bg-bg", label: "Lined" },
  };

  const getNoteHtml = () => {
    return noteRef.current?.innerHTML ?? "";
  };

  const handleSaveDoc = () => {
    const htmlContent = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head><meta charset="utf-8"><title>Research note — Morning reading</title>
<style>
  body { font-family: Georgia, serif; font-size: ${size}px; line-height: 1.8; color: #18181b; max-width: 700px; margin: 40px auto; }
  h1 { font-family: sans-serif; font-size: 18px; margin-bottom: 16px; color: #18181b; }
  p { margin-bottom: 14px; }
</style>
</head>
<body>
  <h1>Research note — Morning reading</h1>
  ${getNoteHtml()}
</body>
</html>`;
    const blob = new Blob(["\ufeff", htmlContent], { type: "application/msword" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "agrasandhani-note.doc";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setSavedNotice("Saved .doc");
    window.setTimeout(() => setSavedNotice(null), 2200);
  };

  const handleSavePdf = () => {
    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow?.document;
    if (!doc) {
      iframe.remove();
      return;
    }

    doc.open();
    doc.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Research note — Morning reading</title>
  <style>
    @page { margin: 20mm; }
    body { font-family: Georgia, serif; font-size: ${size}px; line-height: 1.85; color: #18181b; background: ${tone === "warm" ? "#F3ECD9" : "#ffffff"}; padding: 24px; }
    .meta { font-family: sans-serif; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #71717a; margin-bottom: 18px; }
    h1 { font-family: sans-serif; font-size: 20px; margin: 0 0 6px; color: #18181b; }
    p { margin: 0 0 14px; }
  </style>
</head>
<body>
  <h1>Research note — Morning reading</h1>
  <div class="meta">Agrasandhani · Personal notebook</div>
  ${getNoteHtml()}
</body>
</html>`);
    doc.close();

    iframe.contentWindow?.focus();
    iframe.contentWindow?.print();
    window.setTimeout(() => iframe.remove(), 1000);
  };
  return (
    <div className="grid lg:grid-cols-12 gap-8 items-stretch">
      <div className="lg:col-span-4 paper-card p-6 flex flex-col justify-between gap-6">
        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted mb-3">Paper tone</p>
            <div className="flex items-center gap-1 p-1 rounded-[10px] border border-line bg-bg w-full" role="tablist" aria-label="Paper tone">
              {(Object.keys(tones) as Array<keyof typeof tones>).map((k) => {
                const isActive = tone === k;
                return (
                  <button
                    key={k}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setTone(k)}
                    className={`relative flex-1 whitespace-nowrap px-2.5 py-2 text-xs sm:text-[13px] rounded-[8px] font-medium transition-colors text-center ${
                      isActive ? "text-bg font-semibold" : "text-muted hover:text-fg"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="paper-tone-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-[8px] bg-accent shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{tones[k].label}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-xs font-semibold uppercase tracking-[0.12em] text-muted" htmlFor="font-size">Text size</label>
              <span className="text-xs font-mono tabular-nums px-2 py-0.5 rounded-md border border-line bg-bg text-fg">{size}px</span>
            </div>
            <input
              id="font-size"
              type="range"
              min={14}
              max={20}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="w-full accent-[var(--accent)]"
            />
            <div className="flex justify-between text-xs text-muted mt-1.5"><span>Compact</span><span>Comfortable</span></div>
          </div>
          <div className="pt-2 border-t border-line flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">3D Notebook</p>
              <p className="text-xs text-muted mt-0.5">Angled depth &amp; stacked pages</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={tilt3d}
              onClick={() => setTilt3d((v) => !v)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                tilt3d
                  ? "border-accent/50 bg-accent/15 text-accent"
                  : "border-line bg-bg text-muted hover:text-fg"
              }`}
            >
              {tilt3d ? "3D On" : "Flat"}
            </button>
          </div>
        </div>
        <p className="text-xs text-muted leading-6 pt-4 border-t border-line">
          A small demonstration of the writing surface. Real notebooks hold your documents, highlights and linked notes together.
        </p>
      </div>

      <div className="lg:col-span-8 flex items-center" style={{ perspective: "1400px" }}>
        <motion.div
          animate={{
            rotateX: tilt3d ? 2.5 : 0,
            rotateY: tilt3d ? -4.5 : 0,
          }}
          whileHover={tilt3d ? { rotateX: 0.5, rotateY: -1.5, y: -3 } : undefined}
          transition={{ type: "spring", stiffness: 160, damping: 24 }}
          className="relative w-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* 3D stacked page layers underneath */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 rounded-[14px] border border-line transition-all duration-300 ${
              tilt3d ? "translate-x-2.5 translate-y-2.5 opacity-70" : "translate-x-0 translate-y-0 opacity-0"
            } bg-bg-soft`}
          />
          <div
            aria-hidden="true"
            className={`absolute inset-0 rounded-[14px] border border-line transition-all duration-300 ${
              tilt3d ? "translate-x-1.5 translate-y-1.5 opacity-90" : "translate-x-0 translate-y-0 opacity-0"
            } bg-bg-elev`}
          />

          {/* Main 3D Notebook cover/page */}
          <div
            className={`relative rounded-[14px] border border-line-strong overflow-hidden flex flex-col transition-shadow duration-300 ${
              tilt3d
                ? "shadow-[16px_22px_50px_rgba(0,0,0,0.34)]"
                : "shadow-[0_4px_20px_rgba(0,0,0,0.16)]"
            }`}
          >
            {/* Top notebook bar */}
            <div className="px-5 py-3 border-b border-line bg-bg flex items-center justify-between gap-4 relative">
              <div className="flex items-center gap-2.5 text-sm text-muted">
                <BookOpen size={15} className="text-accent" />
                <span className="font-medium text-fg">Research note</span>
                <span className="opacity-40">—</span>
                <span className="hidden sm:inline">Morning reading</span>
              </div>
              <div className="flex items-center gap-2 sm:gap-2.5">
                {savedNotice && (
                  <span className="text-[11px] font-medium text-accent">{savedNotice}</span>
                )}
                <button
                  type="button"
                  onClick={handleSaveDoc}
                  title="Save note as Word document (.doc)"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[7px] border border-line bg-bg-elev text-[11px] font-medium text-muted hover:text-fg hover:border-line-strong transition-colors"
                >
                  <FileDown size={12} />
                  <span>Save Doc</span>
                </button>
                <button
                  type="button"
                  onClick={handleSavePdf}
                  title="Save or print note as PDF"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[7px] border border-line bg-bg-elev text-[11px] font-medium text-muted hover:text-fg hover:border-line-strong transition-colors"
                >
                  <Printer size={12} />
                  <span>Save PDF</span>
                </button>
                {/* Ribbon bookmark */}
                <span
                  aria-hidden="true"
                  className="hidden sm:block w-3 h-6 -mb-5 rounded-b-[2px] bg-accent shadow-sm"
                />
              </div>
            </div>

            {/* Paper writing surface */}
            <div className={`p-6 sm:p-9 md:p-11 min-h-[300px] sm:min-h-[350px] flex-1 relative transition-colors duration-200 ${tones[tone].surfaceClass}`}>
              {/* Subtle bookbinding spine shadow on the left */}
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-7 pointer-events-none bg-gradient-to-r from-black/15 via-black/[0.04] to-transparent"
              />
              {/* Subtle vertical margin rule */}
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-8 sm:left-11 w-px pointer-events-none bg-accent/20"
              />
              {tone === "lined" && (
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    backgroundImage: "linear-gradient(transparent 31px, var(--line) 32px)",
                    backgroundSize: "100% 32px",
                    top: 24,
                  }}
                />
              )}
              <div className="relative pl-5 sm:pl-6">
                <p className={`text-[11px] font-semibold tracking-[0.14em] uppercase mb-5 ${tone === "warm" ? "text-[#6f665a]" : "text-muted"}`}>
                  Personal notebook · click to edit
                </p>
                <div
                  ref={noteRef}
                  contentEditable
                  suppressContentEditableWarning
                  className={`serif leading-[1.9] outline-none cursor-text ${tone === "warm" ? "text-[#2b2620]" : "text-fg"}`}
                  style={{ fontSize: `${size}px` }}
                >
                  <p className="mb-5">
                    The useful question is rarely “Where did I save it?” It is “How does this connect to what I already know?”
                  </p>
                  <p className="mb-5">
                    A good workspace should keep the source close to the thought: the{" "}
                    <span
                      className={`px-1.5 py-0.5 rounded ${
                        tone === "warm"
                          ? "bg-[#e2d6bc] text-[#191919] border-b border-[#b99668]"
                          : "bg-accent/15 text-fg border-b border-accent/50"
                      }`}
                    >
                      highlighted passage
                    </span>
                    , the margin note, the follow-up question, and the draft that comes later.
                  </p>
                  <p className={tone === "warm" ? "text-[#5f574c]" : "text-muted"}>
                    When reading feels like paper and thinking feels connected, work becomes easier to trust.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function DocumentWorkspaceDemo() {
  const docs = [
    { id: "petition", name: "Petition.pdf", type: "PDF", content: { title: "Writ Petition (Civil) — Sample", meta: "Filed: 12 March 2026 · Court: Sample High Court", body: ["The petitioner seeks relief against an order dated 4 February 2026. The core issue concerns whether the impugned notice was issued without affording a reasonable opportunity of hearing.", "Key prayer: set aside the notice and restore the matter for fresh consideration. The petition relies on Annexure A (notice), Annexure B (reply) and Annexure C (impugned order)."] } },
    { id: "order", name: "Order_04-02-2026.pdf", type: "PDF", content: { title: "Impugned Order — Sample", meta: "Date: 4 February 2026 · Authority: Sample Authority", body: ["The authority recorded that the reply was considered and proceeded to confirm the demand. The order does not discuss the petitioner's request for personal hearing dated 21 January 2026.", "This omission forms the basis of the procedural fairness challenge in the draft argument."] } },
    { id: "notes", name: "Hearing notes", type: "Note", content: { title: "Hearing Notes — Preparation", meta: "Private note · last edited in demo", body: ["Open with chronology: notice → reply → request for hearing → impugned order. Keep the record page numbers ready.", "Lead argument: violation of natural justice. Secondary: order is non-speaking on the hearing request. Check Annexure B for the exact date."] } },
  ];
  const [active, setActive] = useState(docs[0].id);
  const doc = docs.find((d) => d.id === active)!;
  return (
    <div className="paper-card rounded-[12px] overflow-hidden">
      <div className="bg-[#111114] border-b border-white/10 px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 overflow-x-auto min-w-0" role="tablist" aria-label="Workspace documents">
          {docs.map((d) => (
            <button
              key={d.id}
              role="tab"
              aria-selected={active === d.id}
              onClick={() => setActive(d.id)}
              className={`px-3.5 py-2 text-sm rounded-[9px] border shrink-0 transition-all ${active === d.id ? "bg-[#8b7cf6]/15 border-[#8b7cf6]/50 text-[#f5f5f7] font-medium" : "border-transparent text-muted hover:text-[#f5f5f7] hover:bg-white/[0.04]"}`}
            >
              <span className="inline-flex items-center gap-2"><FileText size={14} className="shrink-0" />{d.name}</span>
            </button>
          ))}
        </div>
        <span className="text-xs text-[#71717a] shrink-0 hidden sm:block">Demo workspace</span>
      </div>
      <div className="grid lg:grid-cols-[1fr_280px] lg:min-h-[380px]">
        <div className="p-5 sm:p-7 md:p-9 bg-[#141418]">
          <AnimatePresence mode="wait">
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-xs tracking-[0.12em] uppercase text-[#71717a] mb-2">{doc.type}</p>
              <h3 className="display text-2xl md:text-3xl tracking-[-0.02em] mb-2">{doc.content.title}</h3>
              <p className="text-sm text-muted mb-6 pb-6 border-b border-white/10">{doc.content.meta}</p>
              <div className="space-y-5 serif text-[17px] leading-8 text-[#e4e4e7]">
                {doc.content.body.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="border-t lg:border-t-0 lg:border-l border-white/10 bg-[#111114] p-6">
          <p className="eyebrow mb-4">In this workspace</p>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3"><span className="w-5 h-5 rounded-[8px] border border-white/15 bg-[#18181d] shrink-0 mt-0.5" /><span className="text-[#d4d4d8] leading-6"><span className="font-medium text-[#f5f5f7]">Read</span> PDFs beside your notes.</span></li>
            <li className="flex gap-3"><span className="w-5 h-5 rounded-[8px] border border-white/15 bg-[#2a2540] shrink-0 mt-0.5" /><span className="text-[#d4d4d8] leading-6"><span className="font-medium text-[#f5f5f7]">Highlight</span> passages worth returning to.</span></li>
            <li className="flex gap-3"><span className="w-5 h-5 rounded-[8px] border border-white/15 bg-[#18181d] shrink-0 mt-0.5 flex items-center justify-center"><Link2 size={11} /></span><span className="text-[#d4d4d8] leading-6"><span className="font-medium text-[#f5f5f7]">Connect</span> a note to the source document.</span></li>
          </ul>
          <div className="mt-8 pt-5 border-t border-white/10">
            <p className="text-xs text-muted leading-6">Sample content shown for illustration. No real client or court data.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const graphNodes = [
  { id: "petition", label: "Writ Petition", x: 145, y: 120, type: "Document", note: "The primary filing. Contains prayers, facts and annexures." },
  { id: "issue", label: "Natural justice", x: 410, y: 78, type: "Issue", note: "Core legal issue linking the order, reply and hearing request." },
  { id: "order", label: "Impugned order", x: 410, y: 215, type: "Document", note: "The order under challenge. Missing discussion of hearing request." },
  { id: "hearing", label: "Hearing request", x: 675, y: 120, type: "Fact", note: "Dated 21 January 2026. A key fact supporting the argument." },
  { id: "annexure", label: "Annexure B", x: 145, y: 315, type: "Evidence", note: "Reply filed on 14 January 2026 with acknowledgement receipt." },
  { id: "chronology", label: "Chronology", x: 410, y: 350, type: "Timeline", note: "Verified sequence of notice, reply, hearing request and order." },
  { id: "note", label: "Argument note", x: 675, y: 315, type: "Note", note: "Your working note connecting facts to the relief sought." },
];

const graphEdges = [
  ["petition", "issue"],
  ["issue", "order"],
  ["issue", "hearing"],
  ["order", "note"],
  ["hearing", "note"],
  ["petition", "order"],
  ["petition", "annexure"],
  ["annexure", "chronology"],
  ["chronology", "order"],
  ["chronology", "note"],
];

export function KnowledgeGraphDemo() {
  const nodes = graphNodes;
  const edges = graphEdges;
  const [selectedId, setSelectedId] = useState("issue");
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    if (!autoPlay) return;
    const id = window.setInterval(() => {
      setSelectedId((prev) => {
        const idx = graphNodes.findIndex((n) => n.id === prev);
        return graphNodes[(idx + 1) % graphNodes.length].id;
      });
    }, 2400);
    return () => window.clearInterval(id);
  }, [autoPlay]);

  const selected = nodes.find((n) => n.id === selectedId) ?? nodes[1];
  const connectedIds = new Set(
    edges
      .filter(([a, b]) => a === selected.id || b === selected.id)
      .map(([a, b]) => (a === selected.id ? b : a))
  );

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-stretch">
      <div className="lg:col-span-8 paper-card rounded-[14px] overflow-hidden flex flex-col">
        <div className="px-5 py-3 border-b border-line bg-bg flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-muted">
            <Link2 size={15} />
            <span>Knowledge graph — sample matter</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border border-line bg-bg-elev text-muted hover:text-fg hover:border-line-strong transition-colors"
            >
              {autoPlay ? <Pause size={11} /> : <Play size={11} />}
              {autoPlay ? "Pause tour" : "Auto-tour"}
            </button>
            <span className="text-xs text-muted hidden sm:inline">Click any node</span>
          </div>
        </div>
        <div className="bg-bg-elev p-3 sm:p-4 flex-1 flex items-center">
          <svg
            viewBox="0 0 820 420"
            className="w-full h-auto"
            role="img"
            aria-label="An interactive knowledge graph showing connections between a petition, issue, order, hearing request, annexure, chronology and note"
          >
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--line)" strokeWidth="1" />
              </pattern>
              <radialGradient id="graphAmbient" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.18" />
                <stop offset="65%" stopColor="var(--accent)" stopOpacity="0.04" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="820" height="420" fill="url(#grid)" rx="8" />
            <motion.circle
              r={210}
              fill="url(#graphAmbient)"
              animate={{ cx: selected.x, cy: selected.y }}
              transition={{ type: "spring", stiffness: 70, damping: 20 }}
            />
            <motion.circle
              cx={410}
              cy={210}
              r={170}
              fill="none"
              stroke="var(--accent)"
              strokeOpacity={0.12}
              strokeWidth={1}
              strokeDasharray="4 8"
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
              style={{ originX: "410px", originY: "210px" }}
            />

            {/* Base edges */}
            {edges.map(([a, b], i) => {
              const A = nodes.find((n) => n.id === a)!;
              const B = nodes.find((n) => n.id === b)!;
              const active = selected.id === a || selected.id === b;
              return (
                <g key={i}>
                  <line
                    x1={A.x}
                    y1={A.y}
                    x2={B.x}
                    y2={B.y}
                    stroke={active ? "var(--accent)" : "var(--line-strong)"}
                    strokeOpacity={active ? 0.5 : 0.65}
                    strokeWidth={active ? 2 : 1.1}
                  />
                  {active && (
                    <motion.line
                      x1={A.x}
                      y1={A.y}
                      x2={B.x}
                      y2={B.y}
                      stroke="var(--accent)"
                      strokeWidth={2.2}
                      strokeDasharray="6 8"
                      initial={{ strokeDashoffset: 28 }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
                    />
                  )}
                </g>
              );
            })}

            {/* Nodes */}
            {nodes.map((n) => {
              const isSel = selected.id === n.id;
              const isNeighbor = connectedIds.has(n.id);
              const w = 152;
              const h = 60;
              return (
                <motion.g
                  key={n.id}
                  onClick={() => {
                    setAutoPlay(false);
                    setSelectedId(n.id);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setAutoPlay(false);
                      setSelectedId(n.id);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Select ${n.label}`}
                  className="cursor-pointer outline-none"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  style={{ originX: `${n.x}px`, originY: `${n.y}px` }}
                >
                  {isSel && (
                    <motion.rect
                      x={n.x - w / 2 - 5}
                      y={n.y - h / 2 - 5}
                      width={w + 10}
                      height={h + 10}
                      rx={17}
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth={1.5}
                      initial={{ opacity: 0.65, scale: 0.98 }}
                      animate={{ opacity: [0.7, 0.15, 0.7], scale: [1, 1.03, 1] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    />
                  )}
                  <rect
                    x={n.x - w / 2}
                    y={n.y - h / 2}
                    width={w}
                    height={h}
                    rx={13}
                    fill={isSel ? "var(--accent)" : "var(--bg-soft)"}
                    stroke={isSel ? "var(--accent)" : isNeighbor ? "var(--accent)" : "var(--line-strong)"}
                    strokeOpacity={isSel ? 1 : isNeighbor ? 0.65 : 1}
                    strokeWidth={isSel ? 2 : 1.2}
                  />
                  <text
                    x={n.x}
                    y={n.y - 6}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="600"
                    letterSpacing="0.06em"
                    fill={isSel ? "#111114" : "var(--muted)"}
                    style={{ fontFamily: "var(--font-sans)", textTransform: "uppercase" }}
                  >
                    {n.type}
                  </text>
                  <text
                    x={n.x}
                    y={n.y + 13}
                    textAnchor="middle"
                    fontSize="13.5"
                    fontWeight="600"
                    fill={isSel ? "#111114" : "var(--fg)"}
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    {n.label}
                  </text>
                </motion.g>
              );
            })}
          </svg>
        </div>
      </div>
      <div className="lg:col-span-4 paper-card rounded-[14px] p-7 flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 flex flex-col"
          >
            <p className="eyebrow mb-4">Selected node</p>
            <p className="text-sm text-muted mb-1">{selected.type}</p>
            <h3 className="display text-3xl tracking-[-0.02em] mb-4">{selected.label}</h3>
            <p className="text-[15px] leading-7 text-muted mb-6">{selected.note}</p>
            <div className="mt-auto pt-6 border-t border-line">
              <p className="text-sm font-medium mb-3">Connected to ({connectedIds.size})</p>
              <div className="flex flex-wrap gap-2">
                {Array.from(connectedIds).map((otherId) => {
                  const other = nodes.find((n) => n.id === otherId)!;
                  return (
                    <button
                      key={otherId}
                      type="button"
                      onClick={() => {
                        setAutoPlay(false);
                        setSelectedId(other.id);
                      }}
                      className="text-xs px-3 py-1.5 rounded-[8px] border border-line bg-bg-soft hover:border-accent/60 hover:text-accent text-fg transition-colors"
                    >
                      {other.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function AiDemo() {
  return (
    <div className="paper-card rounded-[12px] overflow-hidden">
      <div className="px-5 py-3 border-b border-white/10 bg-[#141418] flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm text-muted"><MessageSquare size={15} /><span>Ask your workspace</span></div>
        <span className="text-xs px-2 py-1 rounded-[8px] bg-[#1a1822] border border-[#8b7cf6]/30 text-[#c4b8ff] font-medium">Illustrative demo</span>
      </div>
      <div className="grid lg:grid-cols-[1fr_320px]">
        <div className="p-5 sm:p-7 md:p-9 bg-[#141418]">
          <div className="mb-8">
            <p className="text-xs text-muted mb-2">You</p>
            <div className="inline-block bg-[#27272a] border border-white/10 rounded-[12px] px-4 py-3 text-[15px] text-[#e4e4e7] max-w-xl">
              What supports the natural justice argument in this matter?
            </div>
          </div>
          <div>
            <p className="text-xs text-muted mb-2">Agrasandhani</p>
            <div className="text-[16px] leading-8 text-[#e4e4e7] max-w-2xl space-y-4">
              <p>Based on the documents in this workspace, the natural justice argument rests on two points:</p>
              <p><span className="font-medium text-[#f5f5f7]">1. Hearing request not addressed.</span> The petition notes a request for personal hearing dated 21 January 2026. The impugned order records that the reply was considered but does not discuss that hearing request.</p>
              <p><span className="font-medium text-[#f5f5f7]">2. Relief sought in the petition.</span> The petition asks for the notice to be set aside and the matter restored for fresh consideration.</p>
              <p className="text-sm text-muted border-t border-white/10 pt-4 mt-4">Review before relying on this summary. AI-assisted outputs should be checked against the original record.</p>
            </div>
          </div>
        </div>
        <div className="border-t lg:border-t-0 lg:border-l border-white/10 bg-[#111114] p-6">
          <p className="eyebrow mb-4">Sources referenced</p>
          <div className="space-y-3">
            {[
              { name: "Hearing notes", ref: "Private note", note: "Chronology and argument lead." },
              { name: "Order_04-02-2026.pdf", ref: "Page 2, para 3", note: "No discussion of hearing request." },
              { name: "Petition.pdf", ref: "Prayer clause", note: "Relief and annexure references." },
            ].map((s) => (
              <div key={s.name} className="p-3 rounded-[12px] border border-white/10 bg-[#141418]">
                <div className="flex items-start gap-2 mb-1">
                  <FileText size={14} className="mt-0.5 text-[#a1a1aa] shrink-0" />
                  <p className="text-sm font-medium text-[#f5f5f7] leading-5">{s.name}</p>
                </div>
                <p className="text-xs text-[#a1a1aa] pl-6">{s.ref} · {s.note}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 p-3 rounded-[12px] bg-[#1a1822] border border-[#8b7cf6]/30">
            <p className="text-xs leading-6 text-[#c4b8ff]"><span className="font-semibold">Design principle:</span> answers should point back to the source, not replace it.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

type MatterStatus = "Hearings" | "Drafting" | "Waiting";

interface MatterItem {
  id: string;
  name: string;
  court: string;
  next: string;
  status: MatterStatus;
  note: string;
}

interface FocusTask {
  id: string;
  text: string;
  time: string;
  done: boolean;
}

const initialMatters: MatterItem[] = [
  { id: "m1", name: "Sharma v. State (Sample)", court: "Sample High Court", next: "Hearing · 14 May", status: "Hearings", note: "Reply filed" },
  { id: "m2", name: "Mehta Property Dispute (Sample)", court: "Sample District Court", next: "Draft due · 16 May", status: "Drafting", note: "Written statement" },
  { id: "m3", name: "Khan & Co. Advisory (Sample)", court: "Client meeting", next: "Review · 18 May", status: "Waiting", note: "Documents awaited" },
  { id: "m4", name: "Verma Criminal Revision (Sample)", court: "Sample Sessions Court", next: "Hearing · 21 May", status: "Hearings", note: "Arguments prep" },
];

const initialTasks: FocusTask[] = [
  { id: "t1", text: "Prepare hearing note for Sharma v. State (Sample)", time: "Morning", done: false },
  { id: "t2", text: "Check annexure references in Mehta draft", time: "Midday", done: false },
  { id: "t3", text: "Call client for missing documents", time: "Afternoon", done: false },
];

export function LegalDashboardDemo() {
  const [filter, setFilter] = useState<"All" | MatterStatus>("All");
  const [matters, setMatters] = useState<MatterItem[]>(initialMatters);
  const [tasks, setTasks] = useState<FocusTask[]>(initialTasks);
  const [showAddMatter, setShowAddMatter] = useState(false);
  const [newName, setNewName] = useState("");
  const [newCourt, setNewCourt] = useState("");
  const [newNext, setNewNext] = useState("");
  const [newStatus, setNewStatus] = useState<MatterStatus>("Hearings");
  const [newTaskText, setNewTaskText] = useState("");

  const filtered = matters.filter((m) => filter === "All" || m.status === filter);
  const filters = ["All", "Hearings", "Drafting", "Waiting"] as const;

  const activeCount = matters.length;
  const hearingsCount = matters.filter((m) => m.status === "Hearings").length;
  const draftingCount = matters.filter((m) => m.status === "Drafting").length;

  const handleAddMatter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const item: MatterItem = {
      id: `m-${Date.now()}`,
      name: newName.trim(),
      court: newCourt.trim() || "Sample Court",
      next: newNext.trim() || "Upcoming",
      status: newStatus,
      note: newStatus === "Hearings" ? "Hearing scheduled" : newStatus === "Drafting" ? "In progress" : "Awaiting update",
    };
    setMatters((prev) => [item, ...prev]);
    setNewName("");
    setNewCourt("");
    setNewNext("");
    setShowAddMatter(false);
    setFilter("All");
  };

  const cycleMatterStatus = (id: string) => {
    const order: MatterStatus[] = ["Hearings", "Drafting", "Waiting"];
    setMatters((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        const nextStatus = order[(order.indexOf(m.status) + 1) % order.length];
        return {
          ...m,
          status: nextStatus,
          note: nextStatus === "Hearings" ? "Ready for hearing" : nextStatus === "Drafting" ? "Drafting active" : "Documents awaited",
        };
      })
    );
  };

  const removeMatter = (id: string) => {
    setMatters((prev) => prev.filter((m) => m.id !== id));
  };

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    setTasks((prev) => [...prev, { id: `t-${Date.now()}`, text: newTaskText.trim(), time: "Today", done: false }]);
    setNewTaskText("");
  };

  return (
    <div className="paper-card rounded-[14px] overflow-hidden">
      <div className="bg-bg-elev border-b border-line px-5 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="font-semibold text-[16px] text-fg">Chamber dashboard</h3>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-bg-soft text-muted border border-line">Admin demo</span>
          </div>
          <p className="text-sm text-muted mt-1">Manage active matters, hearings, tasks and chamber workload.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-[10px] border border-line bg-bg" role="tablist" aria-label="Filter matters">
            {filters.map((f) => {
              const isActive = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(f)}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-[7px] transition-colors ${
                    isActive ? "text-bg font-semibold" : "text-muted hover:text-fg"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="chamber-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-[7px] bg-accent shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{f}</span>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => setShowAddMatter((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[9px] bg-accent text-bg text-xs font-semibold hover:opacity-90 transition-opacity"
          >
            <Plus size={14} /> Add matter
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showAddMatter && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleAddMatter}
            className="overflow-hidden border-b border-line bg-bg px-5 py-4"
          >
            <div className="grid sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto_auto] gap-3 items-center">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Matter title (e.g. Rao v. Union)"
                className="px-3.5 py-2 text-sm rounded-[9px] border border-line bg-bg-elev focus:border-accent outline-none"
                required
              />
              <input
                type="text"
                value={newCourt}
                onChange={(e) => setNewCourt(e.target.value)}
                placeholder="Court / Forum"
                className="px-3.5 py-2 text-sm rounded-[9px] border border-line bg-bg-elev focus:border-accent outline-none"
              />
              <input
                type="text"
                value={newNext}
                onChange={(e) => setNewNext(e.target.value)}
                placeholder="Next step (e.g. Hearing · 25 May)"
                className="px-3.5 py-2 text-sm rounded-[9px] border border-line bg-bg-elev focus:border-accent outline-none"
              />
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value as MatterStatus)}
                aria-label="Matter category"
                className="px-3 py-2 text-sm rounded-[9px] border border-line bg-bg-elev focus:border-accent outline-none"
              >
                <option value="Hearings">Hearings</option>
                <option value="Drafting">Drafting</option>
                <option value="Waiting">Waiting</option>
              </select>
              <button
                type="submit"
                className="px-4 py-2 rounded-[9px] bg-accent text-bg text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                Save
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="grid lg:grid-cols-[1.6fr_1fr]">
        <div className="p-5 md:p-6 bg-bg-elev">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            {[
              { label: "Active matters", value: String(activeCount), icon: Scale },
              { label: "Hearings", value: String(hearingsCount), icon: Calendar },
              { label: "Drafts due", value: String(draftingCount), icon: FileText },
            ].map((s) => (
              <div key={s.label} className="border border-line rounded-[12px] p-4 bg-bg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-muted">{s.label}</span>
                  <s.icon size={14} className="text-accent" />
                </div>
                <p className="display text-3xl text-fg">{s.value}</p>
              </div>
            ))}
          </div>
          <div className="space-y-2">
            <div className="hidden md:grid grid-cols-[1.4fr_1fr_1fr] gap-4 px-3 py-2 text-[11px] tracking-[0.08em] uppercase text-muted">
              <span>Matter</span><span>Next step</span><span>Status (click to cycle)</span>
            </div>
            {filtered.length === 0 ? (
              <div className="p-6 text-center rounded-[12px] border border-line bg-bg text-sm text-muted">
                No matters in this filter. Click &ldquo;Add matter&rdquo; above to create one.
              </div>
            ) : (
              filtered.map((m) => (
                <div key={m.id} className="grid md:grid-cols-[1.4fr_1fr_1fr] gap-2 md:gap-4 px-3.5 py-4 border border-line rounded-[12px] bg-bg group">
                  <div>
                    <p className="text-sm font-medium text-fg">{m.name}</p>
                    <p className="text-xs text-muted mt-1 flex items-center gap-1"><MapPin size={11} />{m.court}</p>
                  </div>
                  <div className="text-sm text-muted flex items-center gap-2"><Clock size={13} className="shrink-0" />{m.next}</div>
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => cycleMatterStatus(m.id)}
                      title="Click to cycle matter status"
                      className="text-xs px-2.5 py-1 rounded-[8px] bg-bg-soft border border-line text-fg hover:border-accent/60 transition-colors"
                    >
                      {m.note}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeMatter(m.id)}
                      aria-label={`Remove ${m.name}`}
                      className="opacity-60 hover:opacity-100 text-muted hover:text-rose-500 p-1 rounded transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
        <div className="border-t lg:border-t-0 lg:border-l border-line bg-bg p-6 flex flex-col justify-between gap-6">
          <div>
            <p className="eyebrow mb-4">Today&apos;s focus</p>
            <ul className="space-y-3">
              {tasks.map((t) => (
                <li key={t.id}>
                  <button
                    type="button"
                    onClick={() => toggleTask(t.id)}
                    className="w-full text-left flex gap-3 p-2 -mx-2 rounded-[10px] hover:bg-bg-elev transition-colors group"
                  >
                    <div
                      className={`w-7 h-7 rounded-[8px] border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        t.done
                          ? "border-accent bg-accent text-bg"
                          : "border-line bg-bg-soft text-muted group-hover:border-accent/50"
                      }`}
                    >
                      <CheckCircle2 size={14} />
                    </div>
                    <div className="min-w-0">
                      <p className={`text-sm leading-6 ${t.done ? "line-through text-muted" : "text-fg"}`}>{t.text}</p>
                      <p className="text-xs text-muted mt-0.5">{t.time}</p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
            <form onSubmit={handleAddTask} className="mt-4 flex gap-2">
              <input
                type="text"
                value={newTaskText}
                onChange={(e) => setNewTaskText(e.target.value)}
                placeholder="Add focus task..."
                className="flex-1 px-3 py-1.5 text-xs rounded-[8px] border border-line bg-bg-elev focus:border-accent outline-none"
              />
              <button
                type="submit"
                className="px-3 py-1.5 rounded-[8px] border border-line bg-bg-elev text-xs font-medium text-fg hover:border-accent/60 transition-colors"
              >
                Add
              </button>
            </form>
          </div>
          <div className="p-4 rounded-[12px] border border-line bg-bg-elev">
            <div className="flex items-start gap-2">
              <Shield size={15} className="mt-0.5 text-muted shrink-0" />
              <p className="text-xs leading-6 text-muted">Dashboard figures and matters are demonstration data, not live court information.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PricingTable() {
  const [annual, setAnnual] = useState(false);
  const plans = [
    { name: "Free", price: "₹0", period: "for individuals getting started", desc: "A calm place to begin reading and writing.", features: ["Personal notebooks", "Document reading and notes", "Basic organisation", "Community resources"], cta: "Start free", featured: false },
    { name: "Pro", price: "₹TBD", period: annual ? "per user / month, billed annually" : "per user / month", desc: "For professionals who need a connected workspace.", features: ["Everything in Free", "Advanced PDF workspace", "Knowledge connections", "AI assistant (planned/beta)", "Priority support"], cta: "Choose Pro", featured: true },
    { name: "Team", price: "₹TBD", period: "per user / month", desc: "For chambers and teams working together.", features: ["Everything in Pro", "Shared workspaces", "Team templates and workflows", "Admin controls", "Onboarding support"], cta: "Talk to us", featured: false },
    { name: "Enterprise / API", price: "Custom", period: "for organisations and integrations", desc: "For institutions with specific needs.", features: ["Custom deployment options", "Agrasandhani API (planned)", "Integration support", "Security and procurement review"], cta: "Contact us", featured: false },
  ];
  return (
    <div>
      <div className="flex items-center justify-center gap-3 mb-10">
        <span className={`text-sm ${!annual ? "text-[#f5f5f7] font-medium" : "text-muted"}`}>Monthly</span>
        <button onClick={() => setAnnual(!annual)} className="relative w-11 h-6 rounded-full border border-white/20 bg-[#27272a] transition-colors" aria-label="Toggle annual pricing" aria-pressed={annual}>
          <span className={`absolute top-0.5 left-0.5 w-4.5 h-4.5 rounded-full bg-[#8b7cf6] transition-transform ${annual ? "translate-x-5" : ""}`} style={{width:18,height:18}} />
        </button>
        <span className={`text-sm ${annual ? "text-[#f5f5f7] font-medium" : "text-muted"}`}>Annual <span className="text-[#a1a1aa] font-normal">(details to be confirmed)</span></span>
      </div>
      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
        {plans.map((p) => (
          <div key={p.name} className={`rounded-[12px] p-7 border flex flex-col ${p.featured ? "bg-[#6d5ce8] !text-white border-[#8b7cf6] shadow-[0_12px_40px_rgba(109,92,232,0.28)]" : "bg-[#141418] text-[#f5f5f7] border-white/10"}`}>
            <p className={`text-sm font-medium mb-4 ${p.featured ? "!text-white/85" : "text-muted"}`}>{p.name}</p>
            <div className="mb-2">
              <span className={`display text-4xl tracking-[-0.02em] ${p.featured ? "!text-white" : ""}`}>{p.price}</span>
            </div>
            <p className={`text-sm mb-5 min-h-[40px] ${p.featured ? "!text-white/80" : "text-muted"}`}>{p.period}</p>
            <p className={`text-sm leading-7 mb-6 ${p.featured ? "!text-white/90" : "text-[#d4d4d8]"}`}>{p.desc}</p>
            <ul className="space-y-3 mb-8 flex-1">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm">
                  <CheckCircle2 size={15} className={`mt-0.5 shrink-0 ${p.featured ? "!text-white" : "text-[#8b7cf6]"}`} />
                  <span className={p.featured ? "!text-white/95" : "text-[#d4d4d8]"}>{f}</span>
                </li>
              ))}
            </ul>
            <Link href={p.name === "Enterprise / API" || p.name === "Team" ? "/contact" : "/signup"} className={p.featured ? "inline-flex items-center justify-center gap-2 bg-white !text-[#111114] px-5 py-3 rounded-[12px] text-sm font-semibold hover:bg-[#f4f4f5] transition-colors" : "btn-secondary justify-center"}>{p.cta}</Link>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted text-center">Prices shown as placeholders. Final plans, limits and taxes will be confirmed before launch.</p>
    </div>
  );
}

export function Faq() {
  const items = [
    { q: "What is Agrasandhani?", a: "Agrasandhani is a digital workspace for reading, writing, research and connected knowledge. It brings documents, notes and professional workflows into one place, with a paper-like feel." },
    { q: "Who is Agrasandhani for?", a: "It is designed for lawyers, students, doctors, writers and researchers. The launch focus is Indian legal professionals, with a dedicated legal workspace." },
    { q: "Is Agrasandhani only for lawyers?", a: "No. Agrasandhani is a universal professional notebook. Agrasandhani Legal adds workflows for Indian legal practice, such as matters, hearings, evidence and argument preparation." },
    { q: "How is my data handled?", a: "Agrasandhani is being designed with confidentiality in mind. Security controls, hosting details and certifications will be published clearly as they are confirmed. Avoid treating demo features as compliance guarantees." },
    { q: "Does the AI give legal advice?", a: "No. AI features are meant to help you find and organise information from your workspace. Outputs should be reviewed by a qualified professional before use." },
    { q: "What does “court tracking” mean?", a: "Court tracking is planned to help legal users follow matter dates and updates where reliable data sources are available. Coverage and availability will be listed transparently and should be confirmed before relying on it." },
    { q: "Can I use it on my devices?", a: "Platform availability is being finalised. The product is being designed for modern desktop and mobile use; specific apps and system requirements will be published on the Downloads page." },
  ];
  const [open, setOpen] = useState(0);
  return (
    <div className="max-w-3xl mx-auto">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="border-b border-white/10">
            <button
              type="button"
              className="w-full flex items-start justify-between gap-6 py-5 text-left group"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
            >
              <span className="text-[17px] font-medium text-[#f5f5f7] group-hover:text-accent transition-colors pr-4">{item.q}</span>
              <ChevronDown size={18} className={`mt-1 shrink-0 text-[#a1a1aa] transition-transform duration-200 ${isOpen ? "rotate-180 text-accent" : ""}`} />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-6 pr-10 text-[15px] leading-7 text-muted">{item.a}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

const dualWorkspaceTools = {
  universal: {
    label: "Universal Workspace",
    badge: "Students · Doctors · Writers · Researchers",
    headline: "Read, write, and connect ideas across every project.",
    summary:
      "Every document, highlight, and handwritten-style note stays linked in one calm workspace — so nothing gets buried in folders.",
    tools: [
      {
        name: "Notebooks",
        href: "/notebooks",
        input: "Lecture notes, reading thoughts, drafts",
        action: "Write on Ivory, Warm, or Lined paper and export to Doc / PDF",
        output: "Clean structured notes linked to sources",
      },
      {
        name: "PDF Workspace",
        href: "/pdf-workspace",
        input: "Research papers, books, reference PDFs",
        action: "Read side-by-side with margin highlights and instant citations",
        output: "Annotated documents with traceable passages",
      },
      {
        name: "Knowledge Graph",
        href: "/knowledge-graph",
        input: "Notes, passages, concepts, tags",
        action: "Auto-map relationships across topics and projects",
        output: "Interactive visual trail you can explore anytime",
      },
      {
        name: "AI Assistant",
        href: "/ai",
        input: "Your saved notes and PDF library",
        action: "Ask questions and get answers grounded in your own files",
        output: "Source-linked summaries ready for review",
      },
    ],
  },
  legal: {
    label: "Indian Legal Workspace",
    badge: "Advocates · Chambers · Litigation Teams",
    headline: "Move from scattered case files to courtroom-ready arguments.",
    summary:
      "Purpose-built around Indian legal practice: matters, annexures, hearings, research, chronology, and written submissions in one chain.",
    tools: [
      {
        name: "Evidence Register",
        href: "/evidence",
        input: "Petitions, orders, annexures, affidavits",
        action: "Index exhibits (A-1, A-2...) with page numbers & chamber notes",
        output: "Review-ready exhibit register tied to issues",
      },
      {
        name: "Legal Research",
        href: "/legal-research",
        input: "Matter records, statutory notes, case issues",
        action: "Search across files & link findings straight to arguments",
        output: "Verifiable research trail beside your draft",
      },
      {
        name: "Chamber Dashboard",
        href: "/case-management",
        input: "Active matters, hearing dates, draft deadlines",
        action: "Filter by Hearings, Drafting, or Waiting and track daily focus",
        output: "Clear daily chamber view without missed dates",
      },
      {
        name: "Argument & Cross-Exam",
        href: "/arguments",
        input: "Verified chronology & exhibits",
        action: "Chain Issue → Fact → Record → Relief & witness questions",
        output: "Structured outline ready for oral or written submissions",
      },
    ],
  },
} as const;

export function WorkspaceToolsShowcase() {
  const [mode, setMode] = useState<"universal" | "legal">("universal");
  const current = dualWorkspaceTools[mode];

  return (
    <div className="paper-card rounded-[16px] overflow-hidden">
      <div className="bg-bg border-b border-line px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{current.badge}</p>
          <h3 className="display text-xl sm:text-2xl text-fg mt-1">{current.headline}</h3>
        </div>
        <div className="inline-flex items-center gap-1 p-1 rounded-[11px] border border-line bg-bg-elev self-start md:self-auto shrink-0" role="tablist" aria-label="Choose workspace mode">
          {(["universal", "legal"] as const).map((key) => {
            const isActive = mode === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setMode(key)}
                className={`relative px-4 py-2 text-xs sm:text-sm font-medium rounded-[8px] transition-colors whitespace-nowrap ${
                  isActive ? "text-bg font-semibold" : "text-muted hover:text-fg"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="dual-workspace-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-[8px] bg-accent shadow-sm"
                  />
                )}
                <span className="relative z-10">{dualWorkspaceTools[key].label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-5 sm:p-7 bg-bg-elev">
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-sm sm:text-base text-muted leading-7 max-w-3xl mb-6">{current.summary}</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {current.tools.map((tool, i) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="p-5 rounded-[12px] border border-line bg-bg hover:border-accent/50 hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4 group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-mono text-accent">0{i + 1}</span>
                      <ArrowRight size={14} className="text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <h4 className="font-semibold text-base text-fg group-hover:text-accent transition-colors mb-3">{tool.name}</h4>
                    <div className="space-y-2.5 text-xs leading-5">
                      <div>
                        <span className="text-muted uppercase tracking-wider text-[10px] font-semibold block">Input</span>
                        <span className="text-fg/90">{tool.input}</span>
                      </div>
                      <div>
                        <span className="text-muted uppercase tracking-wider text-[10px] font-semibold block">How it works</span>
                        <span className="text-muted">{tool.action}</span>
                      </div>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-line">
                    <span className="text-muted uppercase tracking-wider text-[10px] font-semibold block mb-0.5">Outcome</span>
                    <span className="text-xs font-medium text-accent">{tool.output}</span>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function UnifiedPlayground() {
  const [tab, setTab] = useState<"notebook" | "graph" | "chamber">("notebook");
  const tabs = [
    { id: "notebook" as const, label: "1. Write & Export", hint: "3D paper & PDF/Doc save" },
    { id: "graph" as const, label: "2. Connect Ideas", hint: "Interactive knowledge graph" },
    { id: "chamber" as const, label: "3. Manage Matters", hint: "Chamber admin dashboard" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-[14px] border border-line bg-bg-elev w-fit max-w-full" role="tablist" aria-label="Interactive workspace demos">
        {tabs.map((t) => {
          const isActive = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setTab(t.id)}
              className={`relative px-4 py-2.5 rounded-[10px] text-left transition-colors ${
                isActive ? "text-bg" : "text-muted hover:text-fg"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="playground-tab-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-[10px] bg-accent shadow-sm"
                />
              )}
              <span className="relative z-10 block text-xs sm:text-sm font-semibold">{t.label}</span>
              <span className={`relative z-10 hidden sm:block text-[11px] ${isActive ? "text-bg/80" : "text-muted"}`}>
                {t.hint}
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {tab === "notebook" && <PaperDemo />}
          {tab === "graph" && <KnowledgeGraphDemo />}
          {tab === "chamber" && <LegalDashboardDemo />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
