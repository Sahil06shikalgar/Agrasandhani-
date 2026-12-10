import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: "For Students" };
export default function Page() {
  return (
    <PlaceholderPage
      eyebrow="Solution"
      title="For students"
      description="A calm study workspace for reading, notes, revision and connected understanding. Keep lectures, PDFs and your own thinking in one place."
      status="Planned"
      sections={[
        { title: "Read and annotate", body: "Keep textbooks, papers and lecture PDFs in a reading workspace where highlights and notes stay connected to the source." },
        { title: "Connect concepts", body: "Link ideas across subjects so revision is built on understanding, not scattered files." },
        { title: "Revision-ready notes", body: "Turn reading into structured notes you can return to when exams or projects arrive." },
        { title: "A workspace that grows", body: "Start simple with notes and documents, then build a personal knowledge base over time." },
      ]}
    />
  );
}
