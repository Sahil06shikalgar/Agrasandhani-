"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FileText, FolderOpen, Link2, Plus, Search, CheckCircle2, BookOpen, Scale } from "lucide-react";

type ExhibitType = "Annexure" | "Order" | "Correspondence" | "Affidavit";

interface ExhibitItem {
  id: string;
  title: string;
  type: ExhibitType;
  date: string;
  pages: string;
  issue: string;
  summary: string;
  note: string;
}

const initialExhibits: ExhibitItem[] = [
  {
    id: "A-1",
    title: "Show Cause Notice",
    type: "Annexure",
    date: "02 Jan 2026",
    pages: "pp. 12–18",
    issue: "Limitation & jurisdiction",
    summary: "Impugned notice proposing demand without prior pre-show-cause consultation.",
    note: "Verify service date on postal tracking receipt.",
  },
  {
    id: "A-2",
    title: "Written Reply to Notice",
    type: "Annexure",
    date: "14 Jan 2026",
    pages: "pp. 19–34",
    issue: "Procedural compliance",
    summary: "Detailed reply raising preliminary objections on jurisdiction and enclosing ledger extracts.",
    note: "Acknowledged by department stamp on p. 19.",
  },
  {
    id: "A-3",
    title: "Request for Personal Hearing",
    type: "Correspondence",
    date: "21 Jan 2026",
    pages: "pp. 35–37",
    issue: "Natural justice",
    summary: "Email & physical letter requesting an opportunity of personal hearing prior to adjudication.",
    note: "Crucial exhibit — unaddressed in final order.",
  },
  {
    id: "A-4",
    title: "Impugned Adjudication Order",
    type: "Order",
    date: "04 Feb 2026",
    pages: "pp. 38–49",
    issue: "Natural justice",
    summary: "Confirms demand stating reply was considered, but contains no mention of the 21 Jan hearing request.",
    note: "Cite paragraph 3 on page 40 during oral submissions.",
  },
  {
    id: "A-5",
    title: "Affidavit in Support of Stay",
    type: "Affidavit",
    date: "11 Mar 2026",
    pages: "pp. 50–56",
    issue: "Interim relief",
    summary: "Sworn affidavit demonstrating irreparable hardship and prima facie case for interim stay.",
    note: "Executed and notarised; attach bank balance certificate.",
  },
];

export function EvidenceWorkspaceDemo() {
  const [exhibits, setExhibits] = useState<ExhibitItem[]>(initialExhibits);
  const [filter, setFilter] = useState<"All" | ExhibitType>("All");
  const [selectedId, setSelectedId] = useState("A-3");
  const [newTitle, setNewTitle] = useState("");
  const [newType, setNewType] = useState<ExhibitType>("Annexure");

  const filtered = exhibits.filter((e) => filter === "All" || e.type === filter);
  const selected = exhibits.find((e) => e.id === selectedId) ?? exhibits[0];

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    const nextId = `A-${exhibits.length + 1}`;
    const item: ExhibitItem = {
      id: nextId,
      title: trimmed,
      type: newType,
      date: "Sample date",
      pages: `pp. ${57 + (exhibits.length - 5) * 4}–${60 + (exhibits.length - 5) * 4}`,
      issue: "Pending review",
      summary: "Sample exhibit added in interactive demonstration.",
      note: "Link this exhibit to a chronology event or argument point.",
    };
    setExhibits((prev) => [...prev, item]);
    setSelectedId(nextId);
    setFilter("All");
    setNewTitle("");
  };

  return (
    <div className="paper-card rounded-[14px] overflow-hidden">
      <div className="bg-bg border-b border-line px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-sm">
          <FolderOpen size={16} className="text-accent" />
          <span className="font-medium text-fg">Evidence register</span>
          <span className="text-xs px-2 py-0.5 rounded-full border border-line bg-bg-elev text-muted">Sample matter</span>
        </div>
        <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-[10px] border border-line bg-bg-elev" role="tablist" aria-label="Filter exhibits">
          {(["All", "Annexure", "Order", "Correspondence", "Affidavit"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={filter === tab}
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 text-xs font-medium rounded-[7px] transition-colors ${
                filter === tab ? "bg-accent text-bg font-semibold" : "text-muted hover:text-fg"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-[1.2fr_1fr]">
        <div className="p-5 sm:p-6 bg-bg-elev border-b lg:border-b-0 lg:border-r border-line flex flex-col justify-between gap-5">
          <div className="space-y-2.5">
            {filtered.map((item) => {
              const active = item.id === selected.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full text-left grid grid-cols-[52px_1fr_auto] gap-3 items-center p-3.5 rounded-[12px] border transition-all ${
                    active
                      ? "border-accent/60 bg-bg shadow-sm"
                      : "border-line bg-bg/60 hover:border-line-strong"
                  }`}
                >
                  <span className={`text-xs font-mono font-semibold ${active ? "text-accent" : "text-muted"}`}>
                    {item.id}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-fg truncate">{item.title}</p>
                    <p className="text-xs text-muted mt-0.5">
                      {item.date} · {item.pages}
                    </p>
                  </div>
                  <span className="text-[11px] px-2 py-0.5 rounded-md border border-line bg-bg-soft text-muted shrink-0">
                    {item.type}
                  </span>
                </button>
              );
            })}
          </div>

          <form onSubmit={handleAdd} className="pt-4 border-t border-line flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Add sample exhibit title..."
              className="flex-1 px-3.5 py-2 text-sm rounded-[10px] border border-line bg-bg focus:border-accent outline-none"
            />
            <select
              value={newType}
              onChange={(e) => setNewType(e.target.value as ExhibitType)}
              aria-label="Exhibit type"
              className="px-3 py-2 text-sm rounded-[10px] border border-line bg-bg focus:border-accent outline-none"
            >
              <option value="Annexure">Annexure</option>
              <option value="Order">Order</option>
              <option value="Correspondence">Correspondence</option>
              <option value="Affidavit">Affidavit</option>
            </select>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-[10px] bg-accent text-bg text-xs font-semibold hover:opacity-90 transition-opacity shrink-0"
            >
              <Plus size={14} /> Add
            </button>
          </form>
        </div>

        <div className="p-6 bg-bg flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 flex flex-col"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="eyebrow !mb-0">Exhibit {selected.id}</span>
                <span className="text-xs text-muted">{selected.pages}</span>
              </div>
              <h3 className="display text-2xl tracking-[-0.02em] text-fg mb-2">{selected.title}</h3>
              <p className="text-xs text-muted mb-5 pb-4 border-b border-line">
                {selected.type} · Dated {selected.date}
              </p>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-1">Summary</p>
                  <p className="text-fg/90 leading-6">{selected.summary}</p>
                </div>
                <div className="p-3.5 rounded-[10px] border border-line bg-bg-elev">
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-1">Chamber note</p>
                  <p className="text-xs leading-6 text-muted">{selected.note}</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted pt-2">
                  <Link2 size={13} className="text-accent" />
                  <span>Linked issue: <strong className="text-fg font-medium">{selected.issue}</strong></span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

interface ResearchResult {
  id: string;
  topic: string;
  sourceType: "Workspace note" | "Matter record" | "Statute reference";
  title: string;
  citation: string;
  excerpt: string;
}

const researchItems: ResearchResult[] = [
  {
    id: "r1",
    topic: "Natural justice",
    sourceType: "Matter record",
    title: "Order_04-02-2026.pdf — Paragraph 3",
    citation: "Annexure A-4 · p. 40",
    excerpt: "Records that written reply was considered, but omits any consideration of the 21 January personal hearing request.",
  },
  {
    id: "r2",
    topic: "Natural justice",
    sourceType: "Workspace note",
    title: "Audi alteram partem — Hearing note",
    citation: "Chamber notebook · Sharma v. State",
    excerpt: "When a statute or fairness requires an opportunity of hearing and a written request is on record, a non-speaking order is vulnerable.",
  },
  {
    id: "r3",
    topic: "Limitation",
    sourceType: "Statute reference",
    title: "Statutory notice & limitation check",
    citation: "Illustrative reference note",
    excerpt: "Verify the outer statutory period from the relevant tax/adjudication chapter before drafting preliminary objections.",
  },
  {
    id: "r4",
    topic: "Interim relief",
    sourceType: "Matter record",
    title: "Stay Affidavit — Paragraph 6",
    citation: "Annexure A-5 · p. 52",
    excerpt: "Sets out prima facie case, balance of convenience, and coercive recovery notice dated 28 February 2026.",
  },
];

export function LegalResearchDemo() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("All");
  const [savedIds, setSavedIds] = useState<string[]>(["r1"]);

  const topics = ["All", "Natural justice", "Limitation", "Interim relief"];
  const results = researchItems.filter((item) => {
    const matchesTopic = topic === "All" || item.topic === topic;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.excerpt.toLowerCase().includes(q) ||
      item.topic.toLowerCase().includes(q);
    return matchesTopic && matchesQuery;
  });

  const toggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="paper-card rounded-[14px] overflow-hidden">
      <div className="bg-bg border-b border-line px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-sm">
          <Scale size={16} className="text-accent" />
          <span className="font-medium text-fg">Research workspace</span>
          <span className="text-xs px-2 py-0.5 rounded-full border border-line bg-bg-elev text-muted">
            {savedIds.length} linked to argument
          </span>
        </div>
        <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-[10px] border border-line bg-bg-elev" role="tablist" aria-label="Filter research topic">
          {topics.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={topic === t}
              onClick={() => setTopic(t)}
              className={`px-3 py-1.5 text-xs font-medium rounded-[7px] transition-colors ${
                topic === t ? "bg-accent text-bg font-semibold" : "text-muted hover:text-fg"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-6 bg-bg-elev space-y-5">
        <div className="flex items-center gap-3 px-4 py-3 rounded-[12px] border border-line bg-bg focus-within:border-accent transition-colors">
          <Search size={16} className="text-muted shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search across matter notes, orders, or issues (e.g. hearing, limitation)..."
            className="w-full text-sm text-fg placeholder:text-muted outline-none bg-transparent"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {results.length === 0 ? (
            <div className="md:col-span-2 p-8 text-center rounded-[12px] border border-line bg-bg text-sm text-muted">
              No matching notes or passages in this sample workspace. Try clearing your filter.
            </div>
          ) : (
            results.map((r) => {
              const linked = savedIds.includes(r.id);
              return (
                <div key={r.id} className="p-5 rounded-[12px] border border-line bg-bg flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-accent">
                        {r.sourceType === "Workspace note" ? <BookOpen size={12} /> : <FileText size={12} />}
                        {r.sourceType}
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded-md border border-line bg-bg-elev text-muted">
                        {r.topic}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-fg mb-1">{r.title}</h3>
                    <p className="text-xs text-muted mb-3">{r.citation}</p>
                    <p className="text-sm leading-6 text-muted">{r.excerpt}</p>
                  </div>
                  <div className="pt-3 border-t border-line flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => toggleSave(r.id)}
                      className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-[8px] border transition-colors ${
                        linked
                          ? "border-accent/50 bg-accent/15 text-accent"
                          : "border-line bg-bg-elev text-muted hover:text-fg"
                      }`}
                    >
                      <CheckCircle2 size={13} />
                      {linked ? "Linked to argument" : "Link to argument"}
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
