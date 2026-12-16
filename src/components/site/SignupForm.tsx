"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronDown, Info, BookOpen, FolderOpen, Search, Scale, Network, FileText, GitBranch, ListChecks } from "lucide-react";

const EARLY_ACCESS_KEY = "agrasandhani-early-access";

const allTools = [
  { icon: BookOpen, name: "Open Notepad", desc: "Write on 3D paper & export to Doc or PDF", href: "/notebooks" },
  { icon: FolderOpen, name: "Evidence Register", desc: "Index exhibits, orders & affidavits", href: "/evidence" },
  { icon: Search, name: "Legal Research", desc: "Search records & link findings to arguments", href: "/legal-research" },
  { icon: Scale, name: "Legal Chamber", desc: "Manage active matters, hearings & tasks", href: "/solutions/lawyers" },
  { icon: Network, name: "Knowledge Graph", desc: "Explore connected documents & issues", href: "/knowledge-graph" },
  { icon: FileText, name: "PDF Workspace", desc: "Read documents side-by-side with notes", href: "/pdf-workspace" },
  { icon: GitBranch, name: "Argument Builder", desc: "Structure Issue → Fact → Record → Relief", href: "/arguments" },
  { icon: ListChecks, name: "Cross-Examination", desc: "Prepare witness questions tied to exhibits", href: "/cross-examination" },
];

type Profession = "Lawyer" | "Student" | "Doctor" | "Writer" | "Researcher" | "Other";
type Workspace = "Individual" | "Team";
const professions: Profession[] = ["Lawyer", "Student", "Doctor", "Writer", "Researcher", "Other"];
const nextSteps: Record<Profession, string[]> = {
  Lawyer: ["Open your chamber workspace", "Add your first matter", "Review documents and connect notes"],
  Student: ["Open your study workspace", "Add your subjects or courses", "Import a PDF and make your first note"],
  Doctor: ["Open your clinical workspace", "Organise reference reading", "Capture structured notes"],
  Writer: ["Open your writing desk", "Start a draft or research notebook", "Collect sources beside your writing"],
  Researcher: ["Open your research workspace", "Collect sources and papers", "Connect notes into a knowledge trail"],
  Other: ["Open your workspace", "Add your first document or note", "Connect what matters"],
};

export function SignupForm({ initialProfession }: { initialProfession?: string }) {
  const matchedProfession = professions.find(
    (p) => p.toLowerCase() === (initialProfession || "").trim().toLowerCase()
  );
  const initial: Profession = matchedProfession ?? "Lawyer";
  const [profession, setProfession] = useState<Profession>(initial);
  const [workspace, setWorkspace] = useState<Workspace>("Individual");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [stateVal, setStateVal] = useState("");
  const [practice, setPractice] = useState("");
  const [court, setCourt] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const steps = nextSteps[profession];

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(EARLY_ACCESS_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as {
          name?: string;
          email?: string;
          profession?: Profession;
          workspace?: Workspace;
        };
        if (saved.name && saved.email) {
          queueMicrotask(() => {
            setName(saved.name || "");
            setEmail(saved.email || "");
            if (saved.profession && professions.includes(saved.profession)) setProfession(saved.profession);
            if (saved.workspace) setWorkspace(saved.workspace);
            setSubmitted(true);
          });
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  function validate() {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Please enter your name.";
    if (!email.trim()) e.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Please enter a valid email address.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    try {
      window.localStorage.setItem(
        EARLY_ACCESS_KEY,
        JSON.stringify({ name: name.trim(), email: email.trim(), profession, workspace })
      );
    } catch {
      // ignore storage errors
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="paper-card rounded-[14px] p-6 sm:p-8 md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#13201a] border border-emerald-500/20 flex items-center justify-center text-[#86efac]">
              <CheckCircle2 size={20} />
            </div>
            <p className="eyebrow !mb-0">Early access active</p>
          </div>
          <span className="text-xs text-muted">Saved for {name} ({email})</span>
        </div>
        <h2 className="display text-3xl md:text-4xl tracking-[-0.02em] mb-3">All workspace tools are ready to use.</h2>
        <p className="text-muted leading-7 mb-7 max-w-2xl">
          Your early-access workspace is active locally in this browser. Launch any tool below—your notes, exhibits, and sample matters work immediately.
        </p>

        <div className="grid sm:grid-cols-2 gap-3 mb-8">
          {allTools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="p-4 rounded-[12px] border border-line bg-bg hover:border-accent/50 hover:-translate-y-0.5 transition-all flex items-start gap-3 group"
            >
              <div className="w-9 h-9 rounded-[9px] border border-line bg-bg-soft flex items-center justify-center text-accent shrink-0 mt-0.5">
                <tool.icon size={16} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-fg group-hover:text-accent transition-colors flex items-center justify-between gap-2">
                  <span>{tool.name}</span>
                  <ArrowRight size={13} className="opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </p>
                <p className="text-xs text-muted mt-0.5 leading-5">{tool.desc}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-5 mb-7 pt-6 border-t border-line">
          <div className="p-4 border border-line rounded-[12px] bg-bg">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-2.5">Workspace profile</p>
            <dl className="space-y-1.5 text-sm">
              <div className="flex gap-2"><dt className="text-muted w-24 shrink-0">Profession</dt><dd>{profession}</dd></div>
              <div className="flex gap-2"><dt className="text-muted w-24 shrink-0">Type</dt><dd>{workspace}</dd></div>
              {profession === "Lawyer" && stateVal && <div className="flex gap-2"><dt className="text-muted w-24 shrink-0">State</dt><dd>{stateVal}</dd></div>}
              {profession === "Lawyer" && practice && <div className="flex gap-2"><dt className="text-muted w-24 shrink-0">Practice</dt><dd>{practice}</dd></div>}
              {profession === "Lawyer" && court && <div className="flex gap-2"><dt className="text-muted w-24 shrink-0">Court</dt><dd>{court}</dd></div>}
            </dl>
          </div>
          <div className="p-4 border border-line rounded-[12px] bg-bg">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-2.5">Recommended first steps</p>
            <ol className="space-y-2">
              {steps.map((s, i) => (
                <li key={s} className="flex gap-2.5 text-xs leading-6 text-muted">
                  <span className="w-5 h-5 rounded-full border border-line bg-bg-soft flex items-center justify-center text-[10px] text-fg shrink-0 mt-0.5">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link href="/notebooks" className="btn-primary">Open Notepad <ArrowRight size={15} /></Link>
          <button type="button" onClick={() => setSubmitted(false)} className="btn-secondary">Edit profile</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="paper-card rounded-[14px] p-6 sm:p-8 md:p-10 space-y-7" noValidate>
      {/* Honest state notice BEFORE the form */}
      <div className="p-4 rounded-[12px] border border-accent/30 bg-accent/10 flex items-start gap-3">
        <Info size={16} className="text-accent shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm leading-6 text-fg/90">
          <span className="font-semibold text-fg">Early access preview:</span> Account creation is not live yet, so submitting this form does not send data or create an account.{" "}
          <Link href="/notebooks" className="underline text-accent font-medium">
            Open the Notepad directly →
          </Link>
        </div>
      </div>

      {/* Essential fields only */}
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="text-sm font-medium mb-2 block">
            Full name <span className="text-accent">*</span>
          </label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-[12px] border border-line-strong bg-bg focus:border-accent outline-none"
            placeholder="Your name"
            autoComplete="name"
            required
          />
          {errors.name && <p className="mt-2 text-sm text-rose-500">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium mb-2 block">
            Work email <span className="text-accent">*</span>
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-[12px] border border-line-strong bg-bg focus:border-accent outline-none"
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
          {errors.email && <p className="mt-2 text-sm text-rose-500">{errors.email}</p>}
        </div>
      </div>

      {/* Optional details tucked cleanly into a collapsible section */}
      <details className="rounded-[12px] border border-line bg-bg p-4 sm:p-5 group">
        <summary className="flex items-center justify-between gap-4 text-sm font-medium text-fg cursor-pointer list-none">
          <span>
            Optional: profession &amp; chamber preferences{" "}
            <span className="text-muted font-normal">(helps tailor your preview)</span>
          </span>
          <ChevronDown size={16} className="text-muted transition-transform group-open:rotate-180 shrink-0" />
        </summary>

        <div className="mt-6 space-y-6 pt-5 border-t border-line">
          <div>
            <p className="text-sm font-medium mb-3">Profession <span className="text-xs text-muted font-normal">(optional)</span></p>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Profession">
              {professions.map((p) => (
                <label
                  key={p}
                  className={`px-3.5 py-2 text-xs sm:text-sm rounded-[10px] border cursor-pointer transition-colors ${
                    profession === p
                      ? "bg-accent text-bg border-accent font-semibold"
                      : "bg-transparent text-muted border-line hover:text-fg hover:border-line-strong"
                  }`}
                >
                  <input type="radio" name="profession" value={p} checked={profession === p} onChange={() => setProfession(p)} className="sr-only" />
                  {p}
                </label>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium mb-3">Workspace type <span className="text-xs text-muted font-normal">(optional)</span></p>
            <div className="grid sm:grid-cols-2 gap-3">
              {(["Individual", "Team"] as const).map((w) => (
                <label
                  key={w}
                  className={`p-3.5 rounded-[12px] border cursor-pointer transition-colors ${
                    workspace === w ? "border-accent bg-bg-elev" : "border-line hover:border-line-strong"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input type="radio" name="workspace" value={w} checked={workspace === w} onChange={() => setWorkspace(w)} className="accent-[var(--accent)]" />
                    <div>
                      <p className="text-sm font-medium text-fg">{w === "Individual" ? "Individual workspace" : "Team / chamber workspace"}</p>
                      <p className="text-xs text-muted mt-0.5">{w === "Individual" ? "For your own work and notes." : "For a chamber, firm or team."}</p>
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {profession === "Lawyer" && (
            <div className="grid sm:grid-cols-3 gap-4 pt-2">
              <div>
                <label htmlFor="state" className="text-xs font-medium mb-1.5 block text-muted">State / region (optional)</label>
                <input id="state" value={stateVal} onChange={(e) => setStateVal(e.target.value)} className="w-full px-3.5 py-2.5 text-sm rounded-[10px] border border-line bg-bg-elev focus:border-accent outline-none" placeholder="e.g. Maharashtra" />
              </div>
              <div>
                <label htmlFor="practice" className="text-xs font-medium mb-1.5 block text-muted">Practice area (optional)</label>
                <input id="practice" value={practice} onChange={(e) => setPractice(e.target.value)} className="w-full px-3.5 py-2.5 text-sm rounded-[10px] border border-line bg-bg-elev focus:border-accent outline-none" placeholder="e.g. Civil, Writ" />
              </div>
              <div>
                <label htmlFor="court" className="text-xs font-medium mb-1.5 block text-muted">Primary court (optional)</label>
                <input id="court" value={court} onChange={(e) => setCourt(e.target.value)} className="w-full px-3.5 py-2.5 text-sm rounded-[10px] border border-line bg-bg-elev focus:border-accent outline-none" placeholder="e.g. Bombay High Court" />
              </div>
            </div>
          )}
        </div>
      </details>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button type="submit" className="btn-primary">
          Join the early access list <ArrowRight size={16} />
        </button>
        <Link href="/#sample-workspace" className="btn-secondary">
          Explore the sample workspace
        </Link>
      </div>
    </form>
  );
}
