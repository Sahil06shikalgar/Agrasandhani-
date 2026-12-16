import type { Metadata } from "next";
import { OpenNotepad } from "@/components/site/OpenNotepad";

export const metadata: Metadata = {
  title: "Notebooks — Open Notepad",
  description:
    "Write, organise and export notes to Word (.doc) or PDF immediately — no sign-in or sign-up required.",
};

export default function NotebooksPage() {
  return (
    <section className="pt-10 md:pt-14 pb-20">
      <div className="container-shell">
        <div className="max-w-3xl mb-8">
          <p className="eyebrow mb-3">Open Workspace · No Sign-in Required</p>
          <h1 className="display text-3xl sm:text-5xl tracking-[-0.03em] text-fg mb-3">
            Your Notepad, ready immediately.
          </h1>
          <p className="text-base text-muted leading-7">
            Start writing without creating an account. Your notes stay saved locally in your browser and can be exported as a Document (.doc) or PDF anytime.
          </p>
        </div>
        <OpenNotepad />
      </div>
    </section>
  );
}
