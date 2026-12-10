import Link from "next/link";
import { StatusPill } from "@/components/ui/StatusPill";
import type { Status } from "@/lib/site";

export function PlaceholderPage({
  eyebrow,
  title,
  description,
  status = "Planned",
  sections,
}: {
  eyebrow: string;
  title: string;
  description: string;
  status?: Status;
  sections: { title: string; body: string }[];
}) {
  return (
    <div className="section-pad">
      <div className="container-shell">
        <div className="max-w-4xl">
          <p className="eyebrow mb-4">{eyebrow}</p>
          <div className="flex flex-wrap items-center gap-4 mb-5">
            <h1 className="display text-5xl md:text-6xl leading-[1.02] tracking-[-0.03em]">{title}</h1>
            <StatusPill status={status} />
          </div>
          <p className="text-lg md:text-xl leading-8 text-muted max-w-3xl">{description}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/signup" className="btn-primary">Get started free</Link>
            <Link href="/" className="btn-secondary">Back to home</Link>
          </div>
        </div>
        <div className="mt-16 grid md:grid-cols-2 gap-6">
          {sections.map((s) => (
            <div key={s.title} className="paper-card rounded-[12px] p-7">
              <h2 className="font-semibold text-lg mb-3">{s.title}</h2>
              <p className="text-muted leading-7">{s.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-sm text-muted border-t border-white/10 pt-6">
          This page is a product information placeholder. Features, availability and scope shown here may be planned and are subject to confirmation.
        </p>
      </div>
    </div>
  );
}
