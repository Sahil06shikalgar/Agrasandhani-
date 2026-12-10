import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: "For Researchers" };
export default function Page() {
  return (
    <PlaceholderPage
      eyebrow="Solution"
      title="For researchers"
      description="A connected workspace for literature, evidence and careful thinking. Build a trail from source to claim to conclusion."
      status="Planned"
      sections={[
        { title: "Literature in one place", body: "Read papers and documents in a workspace built for annotation and comparison." },
        { title: "Evidence trails", body: "Keep claims linked to the sources that support them, making review and writing easier." },
        { title: "Connected knowledge", body: "Use a knowledge graph to see how concepts, sources and notes relate." },
        { title: "Reviewable outputs", body: "Any AI-assisted summary should point back to the source and remain subject to human review." },
      ]}
    />
  );
}
