"use client";

import { useEffect, useRef, useState } from "react";
import { BookOpen, FileDown, Plus, Printer, Trash2 } from "lucide-react";

interface NoteEntry {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
}

const STORAGE_KEY = "agrasandhani-open-notes";

const defaultNotes: NoteEntry[] = [
  {
    id: "welcome",
    title: "Quick Note",
    content:
      "Start typing here right away — no sign-in or account required.\n\nYour notes are automatically saved in this browser, and you can export any note as a Word document (.doc) or PDF anytime.",
    updatedAt: "Just now",
  },
];

export function OpenNotepad() {
  const [notes, setNotes] = useState<NoteEntry[]>(defaultNotes);
  const [activeId, setActiveId] = useState<string>("welcome");
  const [tone, setTone] = useState<"ivory" | "warm" | "lined">("ivory");
  const [size, setSize] = useState(16);
  const [notice, setNotice] = useState<string | null>(null);
  const hydratedRef = useRef(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as NoteEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          queueMicrotask(() => {
            setNotes(parsed);
            setActiveId(parsed[0].id);
          });
        }
      }
    } catch {
      // ignore storage read errors
    } finally {
      hydratedRef.current = true;
    }
  }, []);

  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // ignore storage write errors
    }
  }, [notes]);

  const activeNote = notes.find((n) => n.id === activeId) ?? notes[0];

  const updateActive = (patch: Partial<NoteEntry>) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === activeNote.id ? { ...n, ...patch, updatedAt: "Saved locally" } : n
      )
    );
  };

  const addNote = () => {
    const id = `note-${Date.now()}`;
    const created: NoteEntry = {
      id,
      title: `Untitled Note ${notes.length + 1}`,
      content: "",
      updatedAt: "Just now",
    };
    setNotes((prev) => [created, ...prev]);
    setActiveId(id);
  };

  const deleteNote = (id: string) => {
    if (notes.length <= 1) return;
    const remaining = notes.filter((n) => n.id !== id);
    setNotes(remaining);
    if (activeId === id) {
      setActiveId(remaining[0].id);
    }
  };

  const escapeHtml = (str: string) =>
    str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\n/g, "<br/>");

  const handleSaveDoc = () => {
    const htmlContent = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head><meta charset="utf-8"><title>${escapeHtml(activeNote.title)}</title>
<style>
  body { font-family: Georgia, serif; font-size: ${size}px; line-height: 1.85; color: #18181b; max-width: 720px; margin: 40px auto; }
  h1 { font-family: sans-serif; font-size: 22px; margin-bottom: 16px; }
</style>
</head>
<body>
  <h1>${escapeHtml(activeNote.title)}</h1>
  <div>${escapeHtml(activeNote.content)}</div>
</body>
</html>`;
    const blob = new Blob(["\ufeff", htmlContent], { type: "application/msword" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeNote.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "note"}.doc`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setNotice("Saved .doc");
    window.setTimeout(() => setNotice(null), 2000);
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
  <title>${escapeHtml(activeNote.title)}</title>
  <style>
    @page { margin: 20mm; }
    body { font-family: Georgia, serif; font-size: ${size}px; line-height: 1.85; color: #18181b; background: ${tone === "warm" ? "#F3ECD9" : "#ffffff"}; padding: 24px; }
    h1 { font-family: sans-serif; font-size: 22px; margin: 0 0 8px; }
    .meta { font-family: sans-serif; font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: #71717a; margin-bottom: 20px; }
  </style>
</head>
<body>
  <h1>${escapeHtml(activeNote.title)}</h1>
  <div class="meta">Agrasandhani Notepad</div>
  <div>${escapeHtml(activeNote.content)}</div>
</body>
</html>`);
    doc.close();
    iframe.contentWindow?.focus();
    iframe.contentWindow?.print();
    window.setTimeout(() => iframe.remove(), 1000);
  };

  const tones = {
    ivory: { surface: "bg-bg-elev", label: "Ivory" },
    warm: { surface: "bg-[#F3ECD9]", label: "Warm paper" },
    lined: { surface: "bg-bg", label: "Lined" },
  };

  return (
    <div className="paper-card rounded-[16px] overflow-hidden">
      {/* Top Toolbar */}
      <div className="bg-bg border-b border-line px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-sm">
          <BookOpen size={16} className="text-accent" />
          <span className="font-semibold text-fg">Open Notepad</span>
          <span className="text-xs px-2.5 py-0.5 rounded-full border border-line bg-bg-elev text-muted">
            No sign-in required
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {notice && <span className="text-xs font-medium text-accent mr-1">{notice}</span>}
          <div className="inline-flex items-center gap-1 p-1 rounded-[9px] border border-line bg-bg-elev" role="tablist" aria-label="Paper tone">
            {(Object.keys(tones) as Array<keyof typeof tones>).map((k) => (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={tone === k}
                onClick={() => setTone(k)}
                className={`px-2.5 py-1 text-xs rounded-[6px] font-medium transition-colors whitespace-nowrap ${
                  tone === k ? "bg-accent text-bg font-semibold" : "text-muted hover:text-fg"
                }`}
              >
                {tones[k].label}
              </button>
            ))}
          </div>
          <select
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            aria-label="Text size"
            className="px-2.5 py-1.5 text-xs rounded-[8px] border border-line bg-bg-elev text-fg outline-none"
          >
            <option value={14}>14px</option>
            <option value={16}>16px</option>
            <option value={18}>18px</option>
            <option value={20}>20px</option>
          </select>
          <button
            type="button"
            onClick={handleSaveDoc}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] border border-line bg-bg-elev text-xs font-medium text-fg hover:border-accent/50 transition-colors"
          >
            <FileDown size={13} /> Save Doc
          </button>
          <button
            type="button"
            onClick={handleSavePdf}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-accent text-bg text-xs font-semibold hover:opacity-90 transition-opacity"
          >
            <Printer size={13} /> Save PDF
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid lg:grid-cols-[260px_1fr] min-h-[520px]">
        {/* Left Notes Sidebar */}
        <aside className="border-b lg:border-b-0 lg:border-r border-line bg-bg p-4 flex flex-col gap-3">
          <button
            type="button"
            onClick={addNote}
            className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-[10px] border border-line-strong bg-bg-elev text-xs font-semibold text-fg hover:border-accent/60 hover:text-accent transition-colors"
          >
            <Plus size={14} /> New note
          </button>

          <div className="space-y-1.5 overflow-y-auto max-h-[220px] lg:max-h-[420px]">
            {notes.map((n) => {
              const isActive = n.id === activeNote.id;
              return (
                <div
                  key={n.id}
                  className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-[10px] border transition-colors ${
                    isActive
                      ? "border-accent/50 bg-bg-elev"
                      : "border-transparent hover:bg-bg-elev/60"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(n.id)}
                    className="flex-1 text-left min-w-0"
                  >
                    <p className={`text-sm truncate ${isActive ? "font-semibold text-fg" : "text-muted"}`}>
                      {n.title || "Untitled"}
                    </p>
                    <p className="text-[11px] text-muted mt-0.5">{n.updatedAt}</p>
                  </button>
                  {notes.length > 1 && (
                    <button
                      type="button"
                      onClick={() => deleteNote(n.id)}
                      aria-label={`Delete ${n.title}`}
                      className="text-muted hover:text-rose-500 p-1 rounded transition-colors shrink-0"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        {/* Right Writing Surface */}
        <div className={`p-6 sm:p-10 relative transition-colors duration-200 flex flex-col ${tones[tone].surface}`}>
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
          <div className="relative flex-1 flex flex-col max-w-3xl w-full">
            <input
              type="text"
              value={activeNote.title}
              onChange={(e) => updateActive({ title: e.target.value })}
              placeholder="Note title..."
              style={{ outline: "none", boxShadow: "none" }}
              className={`notepad-input display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] bg-transparent mb-4 pb-3 border-b ${
                tone === "warm"
                  ? "text-[#191919] border-[#d8cfbe] placeholder:text-[#8c8272]"
                  : "text-fg border-line placeholder:text-muted"
              }`}
            />
            <textarea
              value={activeNote.content}
              onChange={(e) => updateActive({ content: e.target.value })}
              placeholder="Write your notes here... Saved automatically in your browser."
              style={{ outline: "none", boxShadow: "none" }}
              className={`notepad-input flex-1 min-h-[340px] w-full resize-none bg-transparent border-0 serif leading-[1.9] ${
                tone === "warm"
                  ? "text-[#2b2620] placeholder:text-[#8c8272]"
                  : "text-fg placeholder:text-muted"
              }`}
              style={{ fontSize: `${size}px` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
