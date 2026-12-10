import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: "For Doctors" };
export default function Page() {
  return (
    <PlaceholderPage
      eyebrow="Solution"
      title="For doctors"
      description="A private, organised workspace for clinical reading, reference notes and professional knowledge. Designed to support careful work."
      status="Planned"
      sections={[
        { title: "Reference library", body: "Keep guidelines, papers and clinical references in a readable workspace with your own highlights and notes." },
        { title: "Structured notes", body: "Capture observations and learning in a format you can trust and return to." },
        { title: "Connected knowledge", body: "Link conditions, treatments, references and notes so useful knowledge is easier to find later." },
        { title: "Confidential by design", body: "Built with sensitivity in mind for professional contexts. Specific security details will be published when confirmed." },
      ]}
    />
  );
}
