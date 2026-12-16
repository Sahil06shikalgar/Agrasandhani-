import type { Metadata } from "next";
import { Suspense } from "react";
import { SignupForm } from "@/components/site/SignupForm";

export const metadata: Metadata = {
  title: "Early access",
  description: "Join the Agrasandhani early access list or explore the sample workspace without signing up.",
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
            <div className="space-y-4 text-sm text-[#d4d4d8]">
              <div className="flex gap-3"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />Early access is free for individuals during development.</div>
              <div className="flex gap-3"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />Built first for Indian legal professionals, and adaptable for students, doctors, writers and researchers.</div>
              <div className="flex gap-3"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />Want to try right now? Open the Notepad with zero sign-in.</div>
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
      <p className="eyebrow mb-5">{mode === "signin" ? "Early access" : "Early access"}</p>
      <h1 className="display text-4xl md:text-5xl leading-[1.05] tracking-[-0.03em] mb-5">
        {mode === "signin" ? "Account sign-in is not live yet." : "Join the early access list."}
      </h1>
      <p className="text-[17px] leading-8 text-muted mb-8">
        {mode === "signin"
          ? "Agrasandhani is currently in development. You can try the Open Notepad or sample workspace immediately without an account."
          : "Enter your name and email below to preview your setup, or jump straight into the sample workspace."}
      </p>
    </>
  );
}

async function SignupFormLoader({ searchParams }: { searchParams: Promise<{ profession?: string; mode?: string }> }) {
  const params = await searchParams;
  const profession = typeof params.profession === "string" ? params.profession : undefined;
  return <SignupForm initialProfession={profession} />;
}
