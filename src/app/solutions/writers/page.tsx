import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: "For Writers" };
export default function Page() {
  return (
    <PlaceholderPage
      eyebrow="Solution"
      title="For writers"
      description="A writing desk for drafts, research and long-form thinking. Keep sources close to the page and structure close to the story."
      status="Planned"
      sections={[
        { title: "Draft with context", body: "Write beside your research, notes and source material instead of switching between apps." },
        { title: "Source-linked notes", body: "Capture quotes, references and ideas with a clear path back to where they came from." },
        { title: "Structure long-form work", body: "Organise chapters, scenes, arguments or essays as connected pieces of one project." },
        { title: "A calm surface", body: "A paper-like writing environment that keeps the focus on words and thinking." },
      ]}
    />
  );
}
