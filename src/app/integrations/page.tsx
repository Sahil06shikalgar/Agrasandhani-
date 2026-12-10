import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: 'Integrations' };
export default function Page() {
  return (<PlaceholderPage eyebrow='Product' title='Integrations' description='Connect Agrasandhani with the tools and sources your work depends on.' status='Planned' sections={[{ title: 'Document formats', body: 'Import common document formats into your workspace.' },
      { title: 'Calendar and communication', body: 'Planned connections for scheduling and correspondence context.' },
      { title: 'Legal data sources', body: 'Court and legal information integrations only where confirmed.' },
      { title: 'Agrasandhani API', body: 'Planned infrastructure for Indian court-data access.' }]} />);
}
