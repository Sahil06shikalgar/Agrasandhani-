import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: 'Case management' };
export default function Page() {
  return (<PlaceholderPage eyebrow='Legal workspace' title='Case management' description='Organise matters, tasks, documents and next steps in one chamber view.' status='Planned' sections={[{ title: 'Matter-centric', body: 'Keep every document, note and date under the right matter.' },
      { title: 'Chamber overview', body: 'See active matters, upcoming work and drafts at a glance.' },
      { title: 'Tasks and follow-ups', body: 'Track what needs to be done without losing case context.' },
      { title: 'Built for Indian practice', body: 'Designed around the daily rhythm of chambers and legal teams.' }]} />);
}
