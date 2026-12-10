"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

type Profession = "Lawyer" | "Student" | "Doctor" | "Writer" | "Researcher" | "Other";
type Workspace = "Individual" | "Team";
const professions: Profession[] = ["Lawyer", "Student", "Doctor", "Writer", "Researcher", "Other"];
const nextSteps: Record<Profession, string[]> = {
  Lawyer: ["Set up your chamber or personal workspace", "Create your first matter", "Import a document and start noting"],
  Student: ["Create your study workspace", "Add your subjects or courses", "Import a PDF and make your first note"],
  Doctor: ["Create your professional workspace", "Organise reference reading", "Capture structured notes"],
  Writer: ["Create your writing workspace", "Start a draft or research notebook", "Collect sources beside your writing"],
  Researcher: ["Create your research workspace", "Collect sources and papers", "Connect notes into a knowledge trail"],
  Other: ["Create your workspace", "Add your first document or note", "Connect what matters"],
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
  const [language, setLanguage] = useState("");
  const [practice, setPractice] = useState("");
  const [court, setCourt] = useState("");
  const [chamber, setChamber] = useState<"Individual" | "Chamber/Team">("Individual");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const steps = nextSteps[profession];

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
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="paper-card rounded-[12px] p-8 md:p-10">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-full bg-[#13201a] border border-emerald-500/20 flex items-center justify-center text-[#86efac]"><CheckCircle2 size={20} /></div>
          <p className="eyebrow">Demo request received</p>
        </div>
        <h2 className="display text-3xl md:text-4xl tracking-[-0.02em] mb-4">Your workspace is taking shape.</h2>
        <p className="text-muted leading-8 mb-8 max-w-2xl">This is a frontend demonstration. No account was created and no data was sent. In a live product, your {profession.toLowerCase()} workspace would be prepared with the options below.</p>
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="p-5 border border-white/10 rounded-[12px] bg-[#111114]">
            <p className="text-sm font-medium mb-3">Your selections</p>
            <dl className="space-y-2 text-sm">
              <div className="flex gap-2"><dt className="text-muted w-28 shrink-0">Name</dt><dd>{name}</dd></div>
              <div className="flex gap-2"><dt className="text-muted w-28 shrink-0">Email</dt><dd>{email}</dd></div>
              <div className="flex gap-2"><dt className="text-muted w-28 shrink-0">Profession</dt><dd>{profession}</dd></div>
              <div className="flex gap-2"><dt className="text-muted w-28 shrink-0">Workspace</dt><dd>{workspace}</dd></div>
              {profession === "Lawyer" && stateVal && <div className="flex gap-2"><dt className="text-muted w-28 shrink-0">State</dt><dd>{stateVal}</dd></div>}
              {profession === "Lawyer" && language && <div className="flex gap-2"><dt className="text-muted w-28 shrink-0">Language</dt><dd>{language}</dd></div>}
              {profession === "Lawyer" && practice && <div className="flex gap-2"><dt className="text-muted w-28 shrink-0">Practice</dt><dd>{practice}</dd></div>}
              {profession === "Lawyer" && court && <div className="flex gap-2"><dt className="text-muted w-28 shrink-0">Court</dt><dd>{court}</dd></div>}
            </dl>
          </div>
          <div className="p-5 border border-white/10 rounded-[12px] bg-[#111114]">
            <p className="text-sm font-medium mb-3">Suggested next steps</p>
            <ol className="space-y-3">{steps.map((s, i) => (<li key={s} className="flex gap-3 text-sm leading-7 text-[#d4d4d8]"><span className="w-5 h-5 rounded-full border border-white/15 bg-[#18181d] flex items-center justify-center text-[11px] text-muted shrink-0 mt-0.5">{i + 1}</span>{s}</li>))}</ol>
          </div>
        </div>
        <button onClick={() => setSubmitted(false)} className="btn-secondary">Edit details</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="paper-card rounded-[12px] p-7 md:p-10" noValidate>
      <div className="space-y-8">
        <div>
          <p className="text-sm font-medium mb-3">I am a</p>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Profession">
            {professions.map((p) => (
              <label key={p} className={`px-4 py-2.5 text-sm rounded-[12px] border cursor-pointer transition-colors ${profession === p ? "bg-[#8b7cf6] text-white border-[#8b7cf6]" : "bg-transparent text-[#d4d4d8] border-white/15 hover:border-white/30"}`}>
                <input type="radio" name="profession" value={p} checked={profession === p} onChange={() => setProfession(p)} className="sr-only" />
                {p}
              </label>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-medium mb-3">Workspace type</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {(["Individual", "Team"] as const).map((w) => (
              <label key={w} className={`p-4 rounded-[12px] border cursor-pointer ${workspace === w ? "border-[#8b7cf6] bg-[#111114]" : "border-white/15 hover:border-white/30"}`}>
                <div className="flex items-center gap-3">
                  <input type="radio" name="workspace" value={w} checked={workspace === w} onChange={() => setWorkspace(w)} className="accent-[#8b7cf6]" />
                  <div><p className="text-sm font-medium">{w === "Individual" ? "Individual workspace" : "Team / chamber workspace"}</p><p className="text-xs text-muted mt-0.5">{w === "Individual" ? "For your own work and notes." : "For a chamber, firm or team."}</p></div>
                </div>
              </label>
            ))}
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="name" className="text-sm font-medium mb-2 block">Full name</label>
            <input id="name" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-3 rounded-[12px] border border-white/15 bg-[#141418] focus:border-[#8b7cf6] outline-none" placeholder="Your name" autoComplete="name" />
            {errors.name && <p className="mt-2 text-sm text-rose-500">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="email" className="text-sm font-medium mb-2 block">Work email</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 rounded-[12px] border border-white/15 bg-[#141418] focus:border-[#8b7cf6] outline-none" placeholder="you@example.com" autoComplete="email" />
            {errors.email && <p className="mt-2 text-sm text-rose-500">{errors.email}</p>}
          </div>
        </div>
        {profession === "Lawyer" && (
          <div className="border-t border-white/10 pt-7">
            <p className="text-sm font-medium mb-1">Legal workspace setup <span className="text-muted font-normal">(optional)</span></p>
            <p className="text-sm text-muted mb-5">Help us tailor the workspace for your practice. You can change this later.</p>
            <div className="grid sm:grid-cols-2 gap-5">
              <div><label htmlFor="state" className="text-sm font-medium mb-2 block">State / region</label><input id="state" value={stateVal} onChange={(e) => setStateVal(e.target.value)} className="w-full px-4 py-3 rounded-[12px] border border-white/15 bg-[#141418] outline-none focus:border-[#8a7a60]" placeholder="e.g. Maharashtra" /></div>
              <div><label htmlFor="language" className="text-sm font-medium mb-2 block">Preferred language</label>
                <select id="language" value={language} onChange={(e) => setLanguage(e.target.value)} className="w-full px-4 py-3 rounded-[12px] border border-white/15 bg-[#141418] outline-none focus:border-[#8a7a60]">
                  <option value="">Select a language</option><option>English</option><option>Hindi</option><option>Marathi</option><option>Tamil</option><option>Telugu</option><option>Kannada</option><option>Bengali</option><option>Gujarati</option><option>Malayalam</option><option>Punjabi</option><option>Other</option>
                </select></div>
              <div><label htmlFor="practice" className="text-sm font-medium mb-2 block">Practice area</label><input id="practice" value={practice} onChange={(e) => setPractice(e.target.value)} className="w-full px-4 py-3 rounded-[12px] border border-white/15 bg-[#141418] outline-none focus:border-[#8a7a60]" placeholder="e.g. Civil, criminal, corporate" /></div>
              <div><label htmlFor="court" className="text-sm font-medium mb-2 block">Primary court / jurisdiction</label><input id="court" value={court} onChange={(e) => setCourt(e.target.value)} className="w-full px-4 py-3 rounded-[12px] border border-white/15 bg-[#141418] outline-none focus:border-[#8a7a60]" placeholder="e.g. Delhi High Court" /></div>
            </div>
            <div className="mt-5">
              <p className="text-sm font-medium mb-3">Use</p>
              <div className="flex flex-wrap gap-3">
                {(["Individual", "Chamber/Team"] as const).map((c) => (
                  <label key={c} className={`px-4 py-2.5 text-sm rounded-[12px] border cursor-pointer ${chamber === c ? "bg-[#8b7cf6] text-white border-[#8b7cf6]" : "border-white/15 text-[#d4d4d8]"}`}>
                    <input type="radio" name="chamber" value={c} checked={chamber === c} onChange={() => setChamber(c)} className="sr-only" />{c === "Individual" ? "Individual practice" : "Chamber / team"}
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}
        <div className="border-t border-white/10 pt-7">
          <p className="text-sm font-medium mb-3">What happens next</p>
          <ul className="space-y-2 mb-7">{steps.map((s) => (<li key={s} className="flex gap-3 text-sm text-muted"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#8b7cf6] shrink-0" />{s}</li>))}</ul>
          <button type="submit" className="btn-primary">Create my workspace <ArrowRight size={16} /></button>
          <p className="mt-4 text-xs leading-6 text-muted max-w-xl">This is a demo form. No account is created and no information is transmitted. By continuing in a live product, you would agree to the applicable terms and privacy notice.</p>
        </div>
      </div>
    </form>
  );
}
