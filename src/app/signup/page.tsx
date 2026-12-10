import type { Metadata } from "next";
import { Suspense } from "react";
import { SignupForm } from "@/components/site/SignupForm";

export const metadata: Metadata = {
  title: "Get started",
  description: "Create your Agrasandhani workspace. Choose your profession and set up an individual or team workspace.",
};

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ profession?: string; mode?: string }>;
}) {
  return (
    <section className="section-pad">
      <div className="container-shell">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <Suspense fallback={<p className="eyebrow mb-5">Get started</p>}>
              <SignupIntro searchParams={searchParams} />
            </Suspense>
            <div className="space-y-5 text-sm text-[#d4d4d8]">
              <div className="flex gap-3"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#8b7cf6] shrink-0" />Free to start for individuals.</div>
              <div className="flex gap-3"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#8b7cf6] shrink-0" />Built for lawyers, students, doctors, writers and researchers.</div>
              <div className="flex gap-3"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#8b7cf6] shrink-0" />Your work stays organised, connected and private by design.</div>
            </div>
            <div className="mt-10 p-5 border border-white/10 rounded-[12px] bg-[#111114]">
              <p className="text-sm font-medium mb-2">For Indian legal professionals</p>
              <p className="text-sm leading-7 text-muted">Start with a legal workspace for matters, documents, hearings and argument preparation. Coverage and integrations will be shown transparently.</p>
            </div>
          </div>
          <div className="lg:col-span-8">
            <Suspense fallback={<div className="paper-card rounded-[12px] p-10 text-muted">Loading…</div>}>
              <SignupFormLoader searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}

async function SignupIntro({ searchParams }: { searchParams: Promise<{ profession?: string; mode?: string }> }) {
  const params = await searchParams;
  const mode = params.mode === "signin" ? "signin" : "signup";
  return (
    <>
      <p className="eyebrow mb-5">{mode === "signin" ? "Welcome back" : "Get started"}</p>
      <h1 className="display text-4xl md:text-5xl leading-[1.05] tracking-[-0.03em] mb-5">
        {mode === "signin" ? "Return to your workspace." : "A workspace shaped around your work."}
      </h1>
      <p className="text-[17px] leading-8 text-muted mb-8">
        {mode === "signin"
          ? "Sign-in is shown as a demo on this prototype. In the live product, you’ll be able to access your notebooks, matters and documents securely."
          : "Choose your profession and workspace type. We’ll tailor the first steps so you can begin with clarity."}
      </p>
    </>
  );
}

async function SignupFormLoader({ searchParams }: { searchParams: Promise<{ profession?: string; mode?: string }> }) {
  const params = await searchParams;
  const profession = typeof params.profession === "string" ? params.profession : undefined;
  return <SignupForm initialProfession={profession} />;
}
