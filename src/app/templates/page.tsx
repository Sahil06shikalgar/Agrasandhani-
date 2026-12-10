import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/site/PlaceholderPage";
export const metadata: Metadata = { title: 'Templates & resources' };
export default function Page() {
  return (<PlaceholderPage eyebrow='Resources' title='Templates & resources' description='Start with practical structures for legal, study and research work.' status='Planned' sections={[{ title: 'Legal templates', body: 'Case notes, hearing prep sheets and matter checklists.' },
      { title: 'Study templates', body: 'Revision summaries, lecture notes and reading briefs.' },
      { title: 'Research templates', body: 'Source logs, literature notes and evidence trails.' },
      { title: 'Customisable', body: 'Templates are starting points you can adapt to your own workflow.' }]} />);
}
