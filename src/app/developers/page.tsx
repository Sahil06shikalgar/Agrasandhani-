import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: 'Agrasandhani API' };
export default function Page() {
  return (<PlaceholderPage eyebrow='Developers' title='Agrasandhani API' description='Indian court-data infrastructure for trusted legal workflows.' status='Planned' sections={[{ title: 'Court-data API', body: 'Planned programmatic access to court-data infrastructure.' },
      { title: 'Built for reliability', body: 'Designed with source transparency and clear coverage in mind.' },
      { title: 'Documentation', body: 'API docs, authentication and usage guides will be published when available.' },
      { title: 'Early access', body: 'Contact us if you want to discuss integration needs.' }]} />);
}
