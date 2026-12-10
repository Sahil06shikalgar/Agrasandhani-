import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: 'Legal research' };
export default function Page() {
  return (<PlaceholderPage eyebrow='Legal workspace' title='Legal research' description='Research legal questions with your matter context close at hand.' status='Planned' sections={[{ title: 'Workspace search', body: 'Find relevant passages across your matter documents and notes.' },
      { title: 'Issue-linked research', body: 'Keep references attached to the issue or argument they support.' },
      { title: 'External sources', body: 'Legal database integrations will be listed only where confirmed and available.' },
      { title: 'Responsible use', body: 'Research assistance is meant to support professional judgment, not replace it.' }]} />);
}
