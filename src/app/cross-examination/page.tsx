import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: 'Cross-examination workspace' };
export default function Page() {
  return (<PlaceholderPage eyebrow='Legal workspace' title='Cross-examination workspace' description='Prepare questions, purposes and record references in one place.' status='Planned' sections={[{ title: 'Question planning', body: 'Organise lines of questioning by witness, issue or exhibit.' },
      { title: 'Purpose and reference', body: 'Keep the reason for each question and the supporting record visible.' },
      { title: 'Linked to evidence', body: 'Connect questions to documents, contradictions and chronology.' },
      { title: 'Structured preparation', body: 'A practical workspace for careful courtroom preparation.' }]} />);
}
